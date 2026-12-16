import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {randomBytes,scryptSync,timingSafeEqual,createHash,createHmac} from 'node:crypto';
import {Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {lessons} from '../src/data/curriculum.js';
import {verifyGoogleCredential} from './google-auth.mjs';

const lessonIds=new Set(lessons.map(lesson=>lesson.id));
export const defaultDataDir=path.resolve(process.env.ACADEMY_DATA_DIR||'.local');
const cookieName='js_academy_teacher';
const roles=Object.freeze({ADMIN:'admin',STUDENT:'student'});
const mimeTypes={'video/mp4':'.mp4','video/webm':'.webm','video/ogg':'.ogg'};
const fail=(status,message)=>Object.assign(new Error(message),{status});

export async function initializeTeacher({login,password,name='Eldor Alijonov',dataDir=defaultDataDir}){
 if(!login||password.length<8)throw Error('Login va kamida 8 belgili parol kerak.');
 await fsp.mkdir(dataDir,{recursive:true});
 const salt=randomBytes(16).toString('hex');
 const hash=scryptSync(password,salt,64).toString('hex');
 await fsp.writeFile(path.join(dataDir,'teacher-account.json'),JSON.stringify({login,name,salt,hash}),{mode:0o600});
}
async function readJSON(file,fallback){try{return JSON.parse(await fsp.readFile(file,'utf8'));}catch(error){if(error.code==='ENOENT')return fallback;throw error;}}
async function bodyJSON(req,max=8*1024*1024){
 let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>max)throw fail(413,'So‘rov juda katta.');chunks.push(chunk);}
 try{const value=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!value||typeof value!=='object'||Array.isArray(value))throw Error();return value;}catch{throw fail(400,'So‘rov formati noto‘g‘ri.');}
}
function json(res,status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()'});res.end(JSON.stringify(value));}
function sameOrigin(req){
 const origin=req.headers.origin;if(!origin)return;
 try{if(new URL(origin).host!==req.headers.host)throw Error();}catch{throw fail(403,'Bu manbadan so‘rovga ruxsat yo‘q.');}
}
function sessionCookie(token,req,age=43200){return `${cookieName}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}${process.env.NODE_ENV==='production'||req.socket.encrypted?'; Secure':''}`;}

export function createTeacherAPI({dataDir=defaultDataDir,maxVideoBytes=1024*1024*1024,googleClientId=process.env.GOOGLE_CLIENT_ID||'',adminLogin=process.env.ADMIN_LOGIN||'',adminPassword=process.env.ADMIN_PASSWORD||'',sessionSecret=process.env.SESSION_SECRET||'',verifyGoogle=verifyGoogleCredential}={}){
 const sessions=new Map(),attempts=new Map();let commit=Promise.resolve(),accountCommit=Promise.resolve(),pdfBusy=false;
 const sessionKey=sessionSecret||createHash('sha256').update(path.resolve(dataDir)+'::js-academy-local-session').digest('hex');
 const sessionFile=path.join(dataDir,'sessions.json');let sessionWrite=Promise.resolve();
 const googleChallenges=new Map(),googleRegistrations=new Map();
 const pendingCookie='js_academy_google_signup';
 const readCookie=(req,name)=>req.headers.cookie?.split(';').map(value=>value.trim()).find(value=>value.startsWith(name+'='))?.slice(name.length+1);
 function limited(req,key,max=15){
  const now=Date.now(),ip=key+':'+req.socket.remoteAddress;
  for(const [id,value] of attempts)if(value.until<now)attempts.delete(id);
  let limit=attempts.get(ip);if(!limit){limit={count:0,until:now+15*60*1000};attempts.set(ip,limit);}
  if(++limit.count>max)throw fail(429,'Ko‘p urinish bo‘ldi. 15 daqiqadan keyin qayta urinib ko‘ring.');
 }
 function pendingHeader(token,age=600){return `${pendingCookie}=${token}; HttpOnly; SameSite=Strict; Path=/api/auth; Max-Age=${age}`;}
 const signature=token=>createHmac('sha256',sessionKey).update(token).digest('hex');
 async function persistSessions(){const rows=[...sessions].map(([token,value])=>({token,profile:value.profile,expires:value.expires}));await fsp.mkdir(dataDir,{recursive:true});const temporary=sessionFile+'.tmp';await fsp.writeFile(temporary,JSON.stringify(rows),{mode:0o600});await fsp.rename(temporary,sessionFile);}
 async function signIn(req,res,profile,status=200){
  const now=Date.now();for(const [token,value] of sessions)if(value.expires<now)sessions.delete(token);
  const token=randomBytes(32).toString('hex');const old=getToken(req);if(old)sessions.delete(old);sessions.set(token,{profile,expires:now+12*60*60*1000});sessionWrite=sessionWrite.then(persistSessions);await sessionWrite;
  res.setHeader('Set-Cookie',[sessionCookie(`${token}.${signature(token)}`,req),pendingHeader('',0)]);
  return json(res,status,{authenticated:true,profile});
 }
 const studentsFile=path.join(dataDir,'student-accounts.json');
 const accountFile=path.join(dataDir,'teacher-account.json'),videoDir=path.join(dataDir,'videos'),indexFile=path.join(videoDir,'index.json');
 const getToken=req=>{const value=req.headers.cookie?.split(';').map(item=>item.trim()).find(item=>item.startsWith(cookieName+'='))?.slice(cookieName.length+1);if(!value)return null;const [token,provided]=value.split('.');if(!token||!provided)return null;const expected=Buffer.from(signature(token)),actual=Buffer.from(provided);return actual.length===expected.length&&timingSafeEqual(actual,expected)?token:null;};
 function requireAuth(req){const token=getToken(req),value=sessions.get(token);if(!value||value.expires<Date.now()){if(token)sessions.delete(token);throw fail(401,'Davom etish uchun hisobingizga kiring.');}return value.profile;}
 function requireRole(role){return req=>{const profile=requireAuth(req);if(profile.role!==role)throw fail(403,'Bu sahifa uchun ruxsatingiz yo‘q.');return profile;};}
 const requireAdmin=requireRole(roles.ADMIN);
 function session(req){try{return requireAuth(req);}catch{return null;}}
 async function restoreSessions(){for(const row of await readJSON(sessionFile,[])){if(row.expires>Date.now()&&typeof row.token==='string'&&row.profile?.role) sessions.set(row.token,{profile:row.profile,expires:row.expires});}}
 const ready=restoreSessions();
 async function metadata(){return await readJSON(indexFile,{});}
 const publicVideo=(id,video)=>video?{lessonId:id,name:video.name,size:video.size,type:video.type,uploadedAt:video.uploadedAt,src:`/api/lesson-videos/${id}/content?v=${video.version}`}:null;
 return async function handle(req,res,next=()=>{res.writeHead(404);res.end();}){
  let url;try{url=new URL(req.url,'http://localhost');decodeURIComponent(url.pathname);}catch{return json(res,400,{error:'Manzil noto‘g‘ri.'});}
  if(!url.pathname.startsWith('/api/')){
   if(/\/(?:\.local|\.env)(?:[/.]|$)/i.test(decodeURIComponent(url.pathname))){res.writeHead(403);res.end('Forbidden');return;}
   return next();
  }
  try{
   await ready;
   if(['POST','PUT','DELETE','PATCH'].includes(req.method))sameOrigin(req);
   if(['/api/teacher/session','/api/auth/session'].includes(url.pathname)&&req.method==='GET'){const profile=session(req);return json(res,200,{authenticated:!!profile,profile});}
   if(url.pathname==='/api/admin/session'&&req.method==='GET'){const profile=session(req);return json(res,200,{authenticated:profile?.role===roles.ADMIN,profile:profile?.role===roles.ADMIN?profile:null});}
   if(url.pathname==='/api/auth/google/config'&&req.method==='GET'){
    limited(req,'google-config',40);
    for(const [nonce,expiry] of googleChallenges)if(expiry<Date.now())googleChallenges.delete(nonce);
    if(!googleClientId)return json(res,200,{enabled:false});
    const nonce=randomBytes(32).toString('hex'),state=randomBytes(32).toString('hex');googleChallenges.set(nonce,{state,expires:Date.now()+10*60*1000});
    return json(res,200,{enabled:true,clientId:googleClientId,nonce,state});
   }
   if(url.pathname==='/api/auth/google'&&req.method==='POST'){
    limited(req,'google');
    if(!googleClientId)throw fail(503,'Google orqali kirish hozircha sozlanmagan. Login va parol orqali ro‘yxatdan o‘ting.');
    const input=await bodyJSON(req,16384);
    const challenge=typeof input.nonce==='string'?googleChallenges.get(input.nonce):null;
    if(typeof input.credential!=='string'||typeof input.nonce!=='string'||!challenge||challenge.expires<Date.now()||typeof input.state!=='string'||input.state!==challenge.state)throw fail(401,'Google tasdiqlashi eskirgan yoki so‘rov holati mos emas. Sahifani yangilang.');
    googleChallenges.delete(input.nonce);
    let payload;try{payload=await verifyGoogle(input.credential,googleClientId);}catch{throw fail(401,'Google hisobini tasdiqlab bo‘lmadi. Qayta urinib ko‘ring.');}
    if(!payload?.sub||payload.email_verified!==true||!payload.email||payload.nonce!==input.nonce)throw fail(401,'Google hisobi tasdiqlanmagan yoki ma’lumotlari mos kelmadi.');
    const email=String(payload.email).trim().toLowerCase(),students=await readJSON(studentsFile,[]),account=students.find(value=>value.email?.toLowerCase()===email||value.googleSub===payload.sub);
    if(account)return signIn(req,res,{login:account.login,name:account.name,role:roles.STUDENT,email:account.email,photo:account.photo||payload.picture||''});
    for(const [token,value] of googleRegistrations)if(value.expires<Date.now())googleRegistrations.delete(token);
    const name=String(payload.name||'').slice(0,80),photo=typeof payload.picture==='string'&&payload.picture.startsWith('https://')?payload.picture:'';
    const save=accountCommit.then(async()=>{const latest=await readJSON(studentsFile,[]),existing=latest.find(value=>value.email?.toLowerCase()===email||value.googleSub===payload.sub);if(existing)return existing;latest.push({login:email,name,role:roles.STUDENT,googleSub:payload.sub,email,photo});await fsp.mkdir(dataDir,{recursive:true});await fsp.writeFile(studentsFile+'.tmp',JSON.stringify(latest),{mode:0o600});await fsp.rename(studentsFile+'.tmp',studentsFile);return null;});accountCommit=save.catch(()=>{});const existing=await save;
    if(existing)return signIn(req,res,{login:existing.login,name:existing.name,role:roles.STUDENT,email:existing.email,photo:existing.photo||photo});
    return signIn(req,res,{login:email,name,role:roles.STUDENT,email,photo},201);
   }
   if(url.pathname==='/api/auth/google/complete'&&req.method==='POST')throw fail(410,'Google akkauntiga bevosita Google orqali kiring.');
   if(url.pathname==='/api/auth/register'&&req.method==='POST')throw fail(410,'O‘quvchi hisobi Google orqali yaratiladi.');
   if(['/api/admin/login','/api/teacher/login'].includes(url.pathname)&&req.method==='POST'){
    const ip=req.socket.remoteAddress||'local',now=Date.now();let limit=attempts.get(ip);
    if(!limit||limit.until<now){limit={count:0,until:now+15*60*1000};attempts.set(ip,limit);}
    if(limit.count>=5)throw fail(429,'Ko‘p urinish bo‘ldi. 15 daqiqadan keyin qayta urinib ko‘ring.');
    const input=await bodyJSON(req,4096),login=typeof input.login==='string'?input.login.trim():'',password=typeof input.password==='string'?input.password:'';
    const candidate=createHash('sha256').update(password).digest(),expected=createHash('sha256').update(adminPassword).digest(),loginCandidate=createHash('sha256').update(login.toLowerCase()).digest(),loginExpected=createHash('sha256').update(adminLogin.toLowerCase()).digest();
    const valid=Boolean(adminLogin&&adminPassword)&&timingSafeEqual(candidate,expected)&&timingSafeEqual(loginCandidate,loginExpected);
    if(!valid){limit.count++;throw fail(401,'Login yoki parol noto‘g‘ri.');}
    attempts.delete(ip);return signIn(req,res,{login:adminLogin,name:'Ustoz',role:roles.ADMIN});
   }
   if(['/api/teacher/logout','/api/auth/logout','/api/admin/logout'].includes(url.pathname)&&req.method==='POST'){sessions.delete(getToken(req));googleRegistrations.delete(readCookie(req,pendingCookie));sessionWrite=sessionWrite.then(persistSessions);await sessionWrite;res.setHeader('Set-Cookie',[sessionCookie('',req,0),pendingHeader('',0)]);return json(res,200,{authenticated:false,profile:null});}
   if(url.pathname==='/api/lesson-videos'&&req.method==='GET'){
    const videos=await metadata();return json(res,200,{videos:Object.fromEntries(Object.entries(videos).map(([id,video])=>[id,publicVideo(id,video)]))});
   }
   const videoRoute=url.pathname.match(/^\/api\/lesson-videos\/((?:lesson|setup)-\d{2})(\/content)?$/);
   if(videoRoute){
    const id=videoRoute[1];if(!lessonIds.has(id))throw fail(404,'Dars topilmadi.');
    if(req.method==='GET'&&!videoRoute[2])return json(res,200,{video:publicVideo(id,(await metadata())[id])});
    if(['GET','HEAD'].includes(req.method)&&videoRoute[2]){
     const video=(await metadata())[id];if(!video)throw fail(404,'Video topilmadi.');
     const file=path.join(videoDir,path.basename(video.file));let stat;try{stat=await fsp.stat(file);}catch{throw fail(404,'Video topilmadi.');}
     let start=0,end=stat.size-1,status=200;
     if(req.headers.range){
      const range=req.headers.range.match(/^bytes=(\d*)-(\d*)$/);if(!range||(!range[1]&&!range[2])){res.setHeader('Content-Range',`bytes */${stat.size}`);throw fail(416,'Video oralig‘i noto‘g‘ri.');}
      if(!range[1])start=Math.max(0,stat.size-Number(range[2]));else{start=Number(range[1]);if(range[2])end=Math.min(end,Number(range[2]));}
      if(start> end||start>=stat.size){res.setHeader('Content-Range',`bytes */${stat.size}`);throw fail(416,'Video oralig‘i noto‘g‘ri.');}status=206;
     }
     const headers={'Content-Type':video.type,'Content-Length':end-start+1,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'};
     if(status===206)headers['Content-Range']=`bytes ${start}-${end}/${stat.size}`;
     res.writeHead(status,headers);if(req.method==='HEAD')return res.end();
     await pipeline(fs.createReadStream(file,{start,end}),res);return;
    }
    if(req.method==='PUT'&&!videoRoute[2]){
     requireAdmin(req);
     const type=req.headers['content-type']?.split(';')[0],extension=mimeTypes[type];if(!extension)throw fail(415,'MP4, WebM yoki OGG videosini tanlang.');
     if(Number(req.headers['content-length'])>maxVideoBytes)throw fail(413,'Video hajmi 1 GB dan oshmasin.');
     await fsp.mkdir(videoDir,{recursive:true});const version=randomBytes(16).toString('hex'),filename=`${id}-${version}${extension}`,file=path.join(videoDir,filename);
     let size=0,header=Buffer.alloc(0);
     const limiter=new Transform({transform(chunk,encoding,callback){size+=chunk.length;if(header.length<32)header=Buffer.concat([header,chunk.subarray(0,32-header.length)]);if(size>maxVideoBytes)return callback(fail(413,'Video hajmi 1 GB dan oshmasin.'));callback(null,chunk);}});
     try{
      await pipeline(req,limiter,fs.createWriteStream(file,{flags:'wx'}));
      const valid=type==='video/mp4'?header.subarray(4,8).toString()==='ftyp':type==='video/webm'?header.subarray(0,4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3])):header.subarray(0,4).toString()==='OggS';
      if(!valid)throw fail(415,'Fayl haqiqiy video formatiga mos kelmadi.');
      const video={file:filename,version,name:path.basename(url.searchParams.get('name')||'Video dars').slice(0,200),type,size,uploadedAt:new Date().toISOString()};
      const save=commit.then(async()=>{const videos=await metadata(),old=videos[id];videos[id]=video;const temporary=indexFile+'.tmp';await fsp.writeFile(temporary,JSON.stringify(videos));await fsp.rename(temporary,indexFile);if(old)await fsp.unlink(path.join(videoDir,path.basename(old.file))).catch(()=>{});});
      commit=save.catch(()=>{});await save;return json(res,200,{video:publicVideo(id,video)});
     }catch(error){await fsp.unlink(file).catch(()=>{});throw error;}
    }
   }
   if(['/api/exports/pdf','/api/exports/pages'].includes(url.pathname)&&req.method==='POST'){
    requireAdmin(req);
    const input=await bodyJSON(req,32*1024*1024);if(!lessonIds.has(input.lessonId)||!['lesson','homework','bundle'].includes(input.kind)||typeof input.html!=='string')throw fail(400,'Dars yoki hujjat noto‘g‘ri.');
    if(pdfBusy)throw fail(429,'Boshqa PDF tayyorlanmoqda. Bir necha soniyadan so‘ng qayta urinib ko‘ring.');
    pdfBusy=true;try{const {makePDF,makeDocumentPages}=await import('./pdf.mjs');if(url.pathname.endsWith('/pages'))return json(res,200,{pages:await makeDocumentPages(input.html)});const pdf=await makePDF(input.html);res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':`attachment; filename="${input.lessonId}-${input.kind}.pdf"`,'Content-Length':pdf.length,'Cache-Control':'no-store'});return res.end(pdf);}finally{pdfBusy=false;}
   }
   throw fail(404,'So‘rov topilmadi.');
  }catch(error){if(res.destroyed)return;if(res.headersSent){res.destroy();return;}json(res,error.status||500,{error:error.status?error.message:'Amal bajarilmadi. Qayta urinib ko‘ring.'});}
 };
}
