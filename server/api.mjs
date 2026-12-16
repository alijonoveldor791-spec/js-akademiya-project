import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {randomBytes,randomUUID,timingSafeEqual,createHash,createHmac} from 'node:crypto';
import {Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {lessons} from '../src/data/curriculum.js';
import {verifyGoogleCredential} from './google-auth.mjs';
import {normalizeState} from '../src/lib/storage.js';
import {createTestHandlers} from './modules/tests.mjs';
import {createAIHandler} from './ai.mjs';
import {hashPassword,verifyPassword,constantTimeTextEqual,createAttemptLimiter} from './modules/auth.mjs';
import {createProgressHandler} from './modules/progress.mjs';

const lessonIds=new Set(lessons.map(lesson=>lesson.id));
export const defaultDataDir=path.resolve(process.env.ACADEMY_DATA_DIR||'.local');
const cookieName='js_academy_session';
const roles=Object.freeze({ADMIN:'admin',STUDENT:'student'});
const mimeTypes={'video/mp4':'.mp4','video/webm':'.webm','video/ogg':'.ogg'};
const fail=(status,message)=>Object.assign(new Error(message),{status});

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

export function createAPI({dataDir=defaultDataDir,maxVideoBytes=1024*1024*1024,googleClientId=process.env.GOOGLE_CLIENT_ID||'',adminLogin=process.env.ADMIN_LOGIN||'',adminPassword=process.env.ADMIN_PASSWORD||'',adminName=process.env.ADMIN_NAME||'',sessionSecret=process.env.SESSION_SECRET||'',verifyGoogle=verifyGoogleCredential,generateReview,testBankDir}={}){
 const sessions=new Map(),attempts=new Map(),userRequests=new Map();let commit=Promise.resolve(),accountCommit=Promise.resolve(),pdfBusy=false;
 const sessionKey=sessionSecret||createHash('sha256').update(path.resolve(dataDir)+'::js-academy-local-session').digest('hex');
 const sessionFile=path.join(dataDir,'sessions.json');let sessionWrite=Promise.resolve();
 const googleChallenges=new Map(),pendingRegistrations=new Map();
 const pendingCookie='js_academy_google_signup';
 const readCookie=(req,name)=>req.headers.cookie?.split(';').map(value=>value.trim()).find(value=>value.startsWith(name+'='))?.slice(name.length+1);
 function clientIP(req){if(process.env.TRUST_PROXY==='true'||process.env.TRUST_PROXY==='1'){const forwarded=String(req.headers['x-forwarded-for']||'').split(',').map(value=>value.trim()).filter(Boolean);if(forwarded.length)return forwarded[0];}return req.socket.remoteAddress||'local';}
 const loginLimiter=createAttemptLimiter({clientIP});
 function limited(req,key,max=15){
  const now=Date.now(),ip=key+':'+clientIP(req);
  for(const [id,value] of attempts)if(value.until<now)attempts.delete(id);
  let limit=attempts.get(ip);if(!limit){limit={count:0,until:now+15*60*1000};attempts.set(ip,limit);}
  if(limit.count>=max)throw fail(429,'Ko?p urinish bo?ldi. 15 daqiqadan keyin qayta urinib ko?ring.');
  return limit;
 }
 function pendingHeader(token,age=600){return `${pendingCookie}=${token}; HttpOnly; SameSite=Strict; Path=/api/auth; Max-Age=${age}${process.env.NODE_ENV==='production'?'; Secure':''}`;}
 function setPending(res,payload){const id=randomBytes(24).toString('hex'),expires=Date.now()+10*60*1000;pendingRegistrations.set(id,{payload,expires});const signature=createHmac('sha256',sessionKey).update(id).digest('hex');res.setHeader('Set-Cookie',pendingHeader(`${id}.${signature}`));return id;}
 function getPending(req,purpose){const value=readCookie(req,pendingCookie);if(!value)return null;const [id,provided]=value.split('.');if(!id||!provided)return null;const expected=Buffer.from(createHmac('sha256',sessionKey).update(id).digest('hex')),actual=Buffer.from(provided);if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return null;const pending=pendingRegistrations.get(id);if(!pending||pending.expires<Date.now()||pending.payload.purpose!==purpose)return null;return {id,...pending};}
 const signature=token=>createHmac('sha256',sessionKey).update(token).digest('hex');
 async function persistSessions(){const rows=[...sessions].map(([tokenHash,value])=>({tokenHash,profile:value.profile,expires:value.expires}));await fsp.mkdir(dataDir,{recursive:true});const temporary=sessionFile+'.tmp';await fsp.writeFile(temporary,JSON.stringify(rows),{mode:0o600});await fsp.rename(temporary,sessionFile);}
 async function signIn(req,res,profile,status=200){
  const now=Date.now();for(const [token,value] of sessions)if(value.expires<now)sessions.delete(token);
  const token=randomBytes(32).toString('hex'),tokenHash=createHash('sha256').update(token).digest('hex');const old=getToken(req);if(old)sessions.delete(old);sessions.set(tokenHash,{profile,expires:now+12*60*60*1000});sessionWrite=sessionWrite.then(persistSessions);await sessionWrite;
  res.setHeader('Set-Cookie',[sessionCookie(`${token}.${signature(token)}`,req),pendingHeader('',0)]);
  return json(res,status,{authenticated:true,profile});
 }
 const studentsFile=path.join(dataDir,'student-accounts.json');
 const progressDir=path.join(dataDir,'progress');
 const publicProfile=account=>({id:account.id||account.email,login:account.login,email:account.email,name:account.profile?.fullName||account.name,role:roles.STUDENT,photo:account.profile?.avatar||account.photo||'',profile:account.profile||{fullName:account.name||'',goal:'',bio:'',avatar:account.photo||''}});
 const videoDir=path.join(dataDir,'videos'),indexFile=path.join(videoDir,'index.json');
 const getToken=req=>{const value=req.headers.cookie?.split(';').map(item=>item.trim()).find(item=>item.startsWith(cookieName+'='))?.slice(cookieName.length+1);if(!value)return null;const [token,provided]=value.split('.');if(!token||!provided)return null;const expected=Buffer.from(signature(token)),actual=Buffer.from(provided);return actual.length===expected.length&&timingSafeEqual(actual,expected)?createHash('sha256').update(token).digest('hex'):null;};
 function requireAuth(req){const token=getToken(req),value=sessions.get(token);if(!value||value.expires<Date.now()){if(token)sessions.delete(token);throw fail(401,'Davom etish uchun hisobingizga kiring.');}return value.profile;}
 function requireRole(role){return req=>{const profile=requireAuth(req);if(profile.role!==role)throw fail(403,'Bu sahifa uchun ruxsatingiz yo‘q.');return profile;};}
 const requireAdmin=requireRole(roles.ADMIN);
 function session(req){try{return requireAuth(req);}catch{return null;}}
 async function restoreSessions(){for(const row of await readJSON(sessionFile,[])){if(row.expires>Date.now()&&/^[a-f0-9]{64}$/.test(row.tokenHash||'')&&row.profile?.role)sessions.set(row.tokenHash,{profile:row.profile,expires:row.expires});}}
 const ready=restoreSessions();
 const accountFor=profile=>readJSON(studentsFile,[]).then(rows=>rows.find(value=>value.id===profile.id||value.email===profile.email||value.login===profile.login));
 async function atomicJSON(file,value){await fsp.mkdir(path.dirname(file),{recursive:true});const temporary=file+'.'+randomBytes(6).toString('hex')+'.tmp';await fsp.writeFile(temporary,JSON.stringify(value),{mode:0o600});await fsp.rename(temporary,file);}
 const progressFile=profile=>path.join(progressDir,encodeURIComponent(String(profile.id||profile.email||profile.login)) + '.json');
 function cleanProfile(value,account){const normalized=normalizeState({profile:value}).profile;const avatar=typeof value?.avatar==='string'&&/^https:\/\/lh3\.googleusercontent\.com\//.test(value.avatar)?value.avatar:normalized.avatar;return {fullName:(typeof value?.fullName==='string'?value.fullName.trim().slice(0,80):'')||account.name||'',goal:normalized.goal,bio:normalized.bio,avatar};}
 async function metadata(){return await readJSON(indexFile,{});}
 const publicVideo=(id,video)=>video?{lessonId:id,name:video.name,size:video.size,type:video.type,uploadedAt:video.uploadedAt,src:`/api/lesson-videos/${id}/content?v=${video.version}`}:null;
 const testHandlers=createTestHandlers({dataDir,readJSON,atomicJSON,requireAuth,requireAdmin,bodyJSON,fail,progressFile,sourceDir:testBankDir});
 const aiHandler=createAIHandler({dataDir,findAttempt:testHandlers.findAttempt,userKey:testHandlers.userKey,generateReview,lessons,readJSON,atomicJSON,readProgress:profile=>readJSON(progressFile(profile),{})});
 const progressHandler=createProgressHandler({requireAuth,bodyJSON,fail,readJSON,atomicJSON,progressFile});
 return async function handle(req,res,next=()=>{res.writeHead(404);res.end();}){
  let url;try{url=new URL(req.url,'http://localhost');decodeURIComponent(url.pathname);}catch{return json(res,400,{error:'Manzil noto‘g‘ri.'});}
  if(!url.pathname.startsWith('/api/')){
   if(/\/(?:\.local|\.env)(?:[/.]|$)/i.test(decodeURIComponent(url.pathname))){res.writeHead(403);res.end('Forbidden');return;}
   return next();
  }
  let releaseUser;
  try{
   await ready;
   const activeProfile=session(req);
   if(activeProfile?.role===roles.STUDENT){const key=activeProfile.id||activeProfile.email,previous=userRequests.get(key)||Promise.resolve();let unlock;const current=new Promise(resolve=>{unlock=resolve;});userRequests.set(key,current);await previous;releaseUser=()=>{unlock();if(userRequests.get(key)===current)userRequests.delete(key);};}
   if(['POST','PUT','DELETE','PATCH'].includes(req.method))sameOrigin(req);
   if(url.pathname==='/api/auth/session'&&req.method==='GET'){const profile=session(req);return json(res,200,{authenticated:!!profile,profile});}
   if(url.pathname==='/api/profile'&&req.method==='GET'){
    const profile=requireAuth(req);if(profile.role!==roles.STUDENT)return json(res,200,{profile:{fullName:profile.name,goal:'Ustoz',bio:'',avatar:''}});
    const account=await accountFor(profile);if(!account)throw fail(404,'Hisob topilmadi.');return json(res,200,{profile:account.profile||{fullName:account.name,goal:'',bio:'',avatar:account.photo||''}});
   }
   if(url.pathname==='/api/profile'&&req.method==='PUT'){
    const profile=requireAuth(req);if(profile.role!==roles.STUDENT)throw fail(403,'Profil faqat o‘quvchi hisobida tahrirlanadi.');
    const input=await bodyJSON(req,1024*1024),accounts=await readJSON(studentsFile,[]),account=accounts.find(value=>value.id===profile.id||value.email===profile.email);if(!account)throw fail(404,'Hisob topilmadi.');
    const next=cleanProfile(input.profile,account);if(next.fullName.length<2)throw fail(400,'Ism kamida 2 ta belgidan iborat bo‘lsin.');account.profile=next;await atomicJSON(studentsFile,accounts);
    const active=sessions.get(getToken(req));if(active){active.profile={...active.profile,name:next.fullName,photo:next.avatar,profile:next};sessionWrite=sessionWrite.then(persistSessions);await sessionWrite;}return json(res,200,{profile:next});
   }
   if(await progressHandler(req,res,url))return;
   if(await testHandlers.handle(req,res,url))return;
   if(url.pathname.startsWith('/api/ai/')||url.pathname==='/api/admin/ai/stats'){const profile=url.pathname==='/api/admin/ai/stats'?requireAdmin(req):requireAuth(req);if(await aiHandler(req,res,url,profile))return;}
   if(url.pathname==='/api/admin/session'&&req.method==='GET'){const profile=session(req);return json(res,200,{authenticated:profile?.role===roles.ADMIN,profile:profile?.role===roles.ADMIN?profile:null});}
   if(url.pathname==='/api/auth/google/config'&&req.method==='GET'){
    limited(req,'google-config',40);
    for(const [nonce,expiry] of googleChallenges)if(expiry.expires<Date.now())googleChallenges.delete(nonce);
    if(!googleClientId)return json(res,200,{enabled:false});
    const nonce=randomBytes(32).toString('hex'),state=randomBytes(32).toString('hex');googleChallenges.set(nonce,{state,expires:Date.now()+10*60*1000});
    return json(res,200,{enabled:true,clientId:googleClientId,nonce,state});
   }
   if(url.pathname==='/api/auth/google'&&req.method==='POST'){
    limited(req,'google:'+clientIP(req),10);
    if(!googleClientId)throw fail(503,'Google orqali kirish sozlanmagan.');
    const input=await bodyJSON(req,16384);
    const challenge=typeof input.nonce==='string'?googleChallenges.get(input.nonce):null;
    if(typeof input.credential!=='string'||typeof input.nonce!=='string'||!challenge||challenge.expires<Date.now()||typeof input.state!=='string'||input.state!==challenge.state)throw fail(401,'Google tasdiqlashi eskirgan yoki so?rov holati mos emas. Sahifani yangilang.');
    googleChallenges.delete(input.nonce);
    let payload;try{payload=await verifyGoogle(input.credential,googleClientId);}catch{throw fail(401,'Google hisobini tasdiqlab bo?lmadi. Qayta urinib ko?ring.');}
    if(!payload?.sub||payload.email_verified!==true||!payload.email||payload.nonce!==input.nonce)throw fail(401,'Google hisobi tasdiqlanmagan yoki ma?lumotlari mos kelmadi.');
    const email=String(payload.email).trim().toLowerCase(),name=String(payload.name||'').trim().slice(0,80),photo=typeof payload.picture==='string'&&payload.picture.startsWith('https://')?payload.picture:'';
    if(email===String(adminLogin).toLowerCase())throw fail(409,'Ushbu email manzili ustoz hisobiga tegishli.');
    const accounts=await readJSON(studentsFile,[]),account=accounts.find(value=>value.email?.toLowerCase()===email||value.googleSub===payload.sub),mode=input.mode==='reset'?'reset':'login';
    if(mode==='reset'){
     if(!account)return json(res,200,{passwordResetUnavailable:true});
     const id=setPending(res,{purpose:'reset',email,sub:payload.sub});return json(res,200,{passwordResetRequired:true,profile:{name:account.profile?.fullName||account.name,email:account.email},pendingId:id});
    }
    if(account)return signIn(req,res,publicProfile(account));
    setPending(res,{purpose:'signup',email,sub:payload.sub,name,photo});
    return json(res,200,{passwordSetupRequired:true,profile:{name,email,photo}});
   }
   if(url.pathname==='/api/auth/password/setup'&&req.method==='POST'){
    limited(req,'password-setup:'+clientIP(req),5);const pending=getPending(req,'signup');if(!pending)throw fail(401,'Google tasdiqlashi eskirgan. Qayta ro?yxatdan o?ting.');
    const input=await bodyJSON(req,4096),password=typeof input.password==='string'?input.password:'';if(password.length<8||password.length>256)throw fail(400,'Parol 8 dan 256 belgigacha bo‘lishi kerak.');
    const {salt,hash}=hashPassword(password),account={id:randomUUID(),login:pending.payload.email,email:pending.payload.email,name:pending.payload.name,role:roles.STUDENT,googleSub:pending.payload.sub,salt,hash,photo:pending.payload.photo,profile:{fullName:pending.payload.name,goal:'',bio:'',avatar:pending.payload.photo}};
    const save=accountCommit.then(async()=>{const accounts=await readJSON(studentsFile,[]);if(accounts.some(value=>value.email?.toLowerCase()===account.email))throw fail(409,'Bu email bilan hisob mavjud. Kirish sahifasidan foydalaning.');accounts.push(account);await fsp.mkdir(dataDir,{recursive:true});await fsp.writeFile(studentsFile+'.tmp',JSON.stringify(accounts),{mode:0o600});await fsp.rename(studentsFile+'.tmp',studentsFile);});accountCommit=save.catch(()=>{});await save;pendingRegistrations.delete(pending.id);return signIn(req,res,publicProfile(account),201);
   }
   if(url.pathname==='/api/auth/password/reset'&&req.method==='POST'){
    limited(req,'password-reset:'+clientIP(req),5);const pending=getPending(req,'reset');if(!pending)throw fail(401,'Google tasdiqlashi eskirgan. Qayta urinib ko‘ring.');
    const input=await bodyJSON(req,4096),password=typeof input.password==='string'?input.password:'';if(password.length<8||password.length>256)throw fail(400,'Parol 8 dan 256 belgigacha bo‘lishi kerak.');
    const save=accountCommit.then(async()=>{const accounts=await readJSON(studentsFile,[]),account=accounts.find(value=>value.email?.toLowerCase()===pending.payload.email);if(!account)throw fail(404,'Hisob topilmadi.');Object.assign(account,hashPassword(password));await fsp.writeFile(studentsFile+'.tmp',JSON.stringify(accounts),{mode:0o600});await fsp.rename(studentsFile+'.tmp',studentsFile);return account;});accountCommit=save.catch(()=>{});const account=await save;pendingRegistrations.delete(pending.id);return signIn(req,res,publicProfile(account));
   }
   if(url.pathname==='/api/auth/login'&&req.method==='POST'){
    const input=await bodyJSON(req,4096),login=typeof input.login==='string'?input.login.trim():'',password=typeof input.password==='string'?input.password:'';
    if(login.length>254||password.length>256)throw fail(400,'Login yoki parol noto?g?ri.');
    const limit=loginLimiter.check(req,login);if(!limit)throw fail(429,'Ko?p urinish bo?ldi. 15 daqiqadan keyin qayta urinib ko?ring.');
    const adminValid=Boolean(adminLogin&&adminPassword)&&constantTimeTextEqual(password,adminPassword)&&constantTimeTextEqual(login.toLowerCase(),adminLogin.toLowerCase());
    if(adminValid){limit.reset();return signIn(req,res,{id:'admin',login:adminLogin,name:adminName||adminLogin,role:roles.ADMIN});}
    const accounts=await readJSON(studentsFile,[]),account=accounts.find(value=>(value.login||value.email||'').toLowerCase()===login.toLowerCase()&&value.role===roles.STUDENT);
    if(verifyPassword(password,account)){limit.reset();return signIn(req,res,publicProfile(account));}
    limit.fail();throw fail(401,'Login yoki parol noto?g?ri.');
   }
   if(url.pathname==='/api/auth/logout'&&req.method==='POST'){sessions.delete(getToken(req));pendingRegistrations.delete(readCookie(req,pendingCookie)?.split('.')[0]);sessionWrite=sessionWrite.then(persistSessions);await sessionWrite;res.setHeader('Set-Cookie',[sessionCookie('',req,0),pendingHeader('',0)]);return json(res,200,{authenticated:false,profile:null});}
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
  }catch(error){if(res.destroyed)return;if(res.headersSent){res.destroy();return;}json(res,error.status||500,{error:error.status?error.message:'Amal bajarilmadi. Qayta urinib ko‘ring.'});}finally{releaseUser?.();}
 };
}
