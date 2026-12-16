import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createTeacherAPI} from '../server/teacher-api.mjs';

test('Google creates unique student accounts and admin credentials are protected',async()=>{
 const directory=await fs.mkdtemp(path.join(os.tmpdir(),'academy-auth-'));let payload;
 const options={dataDir:directory,googleClientId:'test-client',adminLogin:'admin-test',adminPassword:'admin-secret',sessionSecret:'test-key',verifyGoogle:async(credential,audience)=>{assert.equal(audience,'test-client');if(credential!=='verified')throw Error('invalid');return payload;}};
 let api=createTeacherAPI(options);const server=http.createServer((req,res)=>api(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base=`http://127.0.0.1:${server.address().port}`;
 const post=(url,input,cookie)=>fetch(base+url,{method:'POST',headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(input)});
 try{
  let config=await fetch(base+'/api/auth/google/config').then(r=>r.json());payload={sub:'sub-1',email:'Student@example.com',name:'Google Student',picture:'https://example.com/avatar.png',email_verified:true,nonce:config.nonce};
  const first=await post('/api/auth/google',{credential:'verified',nonce:config.nonce,state:config.state});assert.equal(first.status,201);const profile=(await first.json()).profile;assert.equal(profile.role,'student');assert.equal(profile.email,'student@example.com');assert.equal(profile.photo,payload.picture);const cookie=first.headers.get('set-cookie').split(';')[0];
  const accounts=JSON.parse(await fs.readFile(path.join(directory,'student-accounts.json'),'utf8'));assert.equal(accounts.length,1);
  api=createTeacherAPI(options);config=await fetch(base+'/api/auth/google/config').then(r=>r.json());payload.nonce=config.nonce;
  const returning=await post('/api/auth/google',{credential:'verified',nonce:config.nonce,state:config.state});assert.equal(returning.status,200);assert.equal((await returning.json()).profile.login,'student@example.com');
  assert.equal((await fetch(base+'/api/lesson-videos/lesson-01',{method:'PUT',headers:{Cookie:cookie,'Content-Type':'video/webm'},body:'bad'})).status,403);
  assert.equal((await post('/api/admin/login',{login:'admin-test',password:'wrong'})).status,401);
  const admin=await post('/api/admin/login',{login:'admin-test',password:'admin-secret'});assert.equal(admin.status,200);assert.equal((await admin.json()).profile.role,'admin');assert.match(admin.headers.get('set-cookie'),/HttpOnly/);
  for(let i=0;i<5;i++)assert.equal((await post('/api/admin/login',{login:'admin-test',password:'wrong'})).status,401);
  assert.equal((await post('/api/admin/login',{login:'admin-test',password:'admin-secret'})).status,429);
 }finally{await new Promise(resolve=>server.close(resolve));await fs.rm(directory,{recursive:true,force:true});}
});
