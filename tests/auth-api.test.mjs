import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createAPI} from '../server/api.mjs';
import {hashPassword} from '../server/modules/auth.mjs';

test('Google password setup, unified logins, reset, admin security and unique student accounts',async()=>{
 const directory=await fs.mkdtemp(path.join(os.tmpdir(),'academy-auth-'));let payload,aiCalls=0;const testBankDir=path.join(directory,'source-tests');await fs.mkdir(testBankDir,{recursive:true});const topics=Array.from({length:5},(_,i)=>({id:'topic-'+i,name:'Mavzu '+i}));const questions=Array.from({length:10},(_,i)=>({id:'q'+i,topic:topics[Math.floor(i/2)],difficulty:i<4?'easy':'medium',type:'concept',question:'Savol '+i+' haqida JavaScript qoidasini tekshirish.',options:['To?g?ri '+i,'Xato A '+i,'Xato B '+i,'Xato C '+i],answer:0,explanation:'Bu javob darsdagi qoidaga mos keladi.',status:i===9?'draft':'approved'}));await fs.writeFile(path.join(testBankDir,'lesson-01.json'),JSON.stringify({version:'fixture-v1',lessonId:'lesson-01',topics,questions}));
 const options={dataDir:directory,testBankDir,googleClientId:'test-client',adminLogin:'admin-test',adminPassword:'admin-secret',adminName:'Sinov ustoz',sessionSecret:'test-key',verifyGoogle:async(credential,audience)=>{assert.equal(audience,'test-client');if(credential!=='verified')throw Error('invalid');return payload;},generateReview:async()=>{aiCalls++;return {summary:'Natijangiz tahlil qilindi.',weakTopics:[],strengths:'Asosiy qoidalarni to?g?ri qo?lladingiz.',nextStep:'Keyingi darsga o?ting.'};}};
 let api=createAPI(options);const server=http.createServer((req,res)=>api(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base=`http://127.0.0.1:${server.address().port}`;
 const post=(url,input,cookie)=>fetch(base+url,{method:'POST',headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(input)});
 try{
  let config=await fetch(base+'/api/auth/google/config').then(r=>r.json());payload={sub:'sub-1',email:'Student@example.com',name:'Google Student',picture:'https://example.com/avatar.png',email_verified:true,nonce:config.nonce};
  const first=await post('/api/auth/google',{credential:'verified',nonce:config.nonce,state:config.state,mode:'signup'});assert.equal(first.status,200);assert.equal((await first.json()).passwordSetupRequired,true);const pending=first.headers.get('set-cookie').split(';')[0];assert.match(first.headers.get('set-cookie'),/HttpOnly/);assert.match(first.headers.get('set-cookie'),/Max-Age=600/);
  const setup=await post('/api/auth/password/setup',{password:'student-pass-123'},pending);assert.equal(setup.status,201);const accountProfile=(await setup.json()).profile;assert.equal(accountProfile.role,'student');assert.equal(accountProfile.email,'student@example.com');assert.equal(accountProfile.photo,payload.picture);const cookie=setup.headers.get('set-cookie').split(';')[0];
  let accounts=JSON.parse(await fs.readFile(path.join(directory,'student-accounts.json'),'utf8'));assert.equal(accounts.length,1);assert.ok(accounts[0].salt&&accounts[0].hash);assert.notEqual(accounts[0].hash,'student-pass-123');
  assert.equal((await post('/api/auth/password/setup',{password:'another-password'},pending)).status,401);
  assert.equal((await post('/api/auth/login',{login:'student@example.com',password:'wrong-pass'})).status,401);
  const studentLogin=await post('/api/auth/login',{login:'STUDENT@example.com',password:'student-pass-123'});assert.equal(studentLogin.status,200);assert.equal((await studentLogin.json()).profile.role,'student');assert.match(studentLogin.headers.get('set-cookie'),/HttpOnly/);const studentCookie=studentLogin.headers.get('set-cookie').split(';')[0];
  config=await fetch(base+'/api/auth/google/config').then(r=>r.json());payload.nonce=config.nonce;
  const resetChallenge=await post('/api/auth/google',{credential:'verified',nonce:config.nonce,state:config.state,mode:'reset'});assert.equal((await resetChallenge.json()).passwordResetRequired,true);const resetCookie=resetChallenge.headers.get('set-cookie').split(';')[0];
  assert.equal((await post('/api/auth/password/reset',{password:'student-pass-456'},resetCookie)).status,200);
  assert.equal((await post('/api/auth/login',{login:'student@example.com',password:'student-pass-123'})).status,401);
  assert.equal((await post('/api/auth/login',{login:'student@example.com',password:'student-pass-456'})).status,200);
  api=createAPI(options);config=await fetch(base+'/api/auth/google/config').then(r=>r.json());payload.nonce=config.nonce;
  const returning=await post('/api/auth/google',{credential:'verified',nonce:config.nonce,state:config.state});assert.equal(returning.status,200);assert.equal((await returning.json()).profile.login,'student@example.com');
  assert.equal((await fetch(base+'/api/lesson-videos/lesson-01',{method:'PUT',headers:{Cookie:studentCookie,'Content-Type':'video/webm'},body:'bad'})).status,403);
  const startTest=await fetch(base+'/api/tests/lesson-01',{headers:{Cookie:studentCookie}});assert.equal(startTest.status,200);let delivered=await startTest.json();assert.equal(delivered.questions.length,9);assert.equal('answer' in delivered.questions[0],false);assert.equal('explanation' in delivered.questions[0],false);
  const adminResponse=await post('/api/auth/login',{login:'admin-test',password:'admin-secret'});assert.equal(adminResponse.status,200);const adminCookie=adminResponse.headers.get('set-cookie').split(';')[0];const drafts=await fetch(base+'/api/admin/tests',{headers:{Cookie:adminCookie}}).then(r=>r.json());assert.equal(drafts.tests[0].questions.length,10);
  await fetch(base+'/api/admin/tests/lesson-01',{method:'PUT',headers:{Cookie:adminCookie,'Content-Type':'application/json'},body:JSON.stringify({questionId:'q9',action:'approve'})});
  delivered=await fetch(base+'/api/tests/lesson-01',{headers:{Cookie:studentCookie}}).then(r=>r.json());assert.equal(delivered.questions.length,10);
  const answers={};for(const question of delivered.questions){const original=questions.find(item=>item.id===question.questionId);answers[question.questionId]=question.options.indexOf(original.options[original.answer]);}
  const submitted=await post('/api/tests/lesson-01/submit',{deliveryId:delivered.deliveryId,answers},studentCookie);assert.equal(submitted.status,200);const attempt=(await submitted.json()).attempt;assert.equal(attempt.score,100);assert.equal(attempt.total,10);assert.equal(Object.values(attempt.byTopic).length,5);assert.ok(attempt.attemptId);
  assert.equal((await post('/api/tests/lesson-01/submit',{deliveryId:delivered.deliveryId,answers},studentCookie)).status,400);
  const progress=await fetch(base+'/api/progress',{headers:{Cookie:studentCookie}}).then(r=>r.json());assert.equal(Object.values(progress.state.records['lesson-01'].tests)[0].score,100);const sessions=JSON.parse(await fs.readFile(path.join(directory,'sessions.json'),'utf8'));assert.ok(sessions.every(row=>typeof row.tokenHash==='string'&&!Object.hasOwn(row,'token')));
  const reviewInput={attemptId:attempt.attemptId},review=await post('/api/ai/review',reviewInput,studentCookie);assert.equal(review.status,200);assert.equal((await review.json()).review.summary,'Natijangiz tahlil qilindi.');assert.equal(aiCalls,1);
  assert.equal((await post('/api/ai/review',reviewInput,studentCookie)).status,200);assert.equal(aiCalls,1);
  assert.equal((await post('/api/ai/review',reviewInput)).status,401);
  const secondPassword=hashPassword('second-student-pass'),allAccounts=JSON.parse(await fs.readFile(path.join(directory,'student-accounts.json'),'utf8'));allAccounts.push({id:'student-2',login:'second@example.com',email:'second@example.com',name:'Ikkinchi',role:'student',...secondPassword,profile:{fullName:'Ikkinchi',goal:'',bio:'',avatar:''}});await fs.writeFile(path.join(directory,'student-accounts.json'),JSON.stringify(allAccounts));
  const secondLogin=await post('/api/auth/login',{login:'second@example.com',password:'second-student-pass'}),secondCookie=secondLogin.headers.get('set-cookie').split(';')[0];assert.equal((await post('/api/ai/review',reviewInput,secondCookie)).status,404);assert.equal(aiCalls,1);

  for(let i=0;i<5;i++)assert.equal((await post('/api/auth/login',{login:'admin-test',password:'wrong'})).status,401);
  assert.equal((await post('/api/auth/login',{login:'admin-test',password:'admin-secret'})).status,429);
 }finally{await new Promise(resolve=>server.close(resolve));await fs.rm(directory,{recursive:true,force:true});}
});
