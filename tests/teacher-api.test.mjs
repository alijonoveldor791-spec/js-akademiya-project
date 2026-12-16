import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createTeacherAPI} from '../server/teacher-api.mjs';

test('admin sessions protect exports and uploads and persist through API restart',async()=>{
 const directory=await fs.mkdtemp(path.join(os.tmpdir(),'academy-teacher-'));
 const options={dataDir:directory,maxVideoBytes:1024,adminLogin:'teacher-test',adminPassword:'unit-test-secret',sessionSecret:'test-session-secret'};
 let api=createTeacherAPI(options);const server=http.createServer((req,res)=>api(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
 try{
  const exportBody={lessonId:'lesson-01',kind:'bundle',html:'<!doctype html><html><body>Lesson</body></html>'};
  assert.equal((await fetch(base+'/api/exports/pdf',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(exportBody)})).status,401);
  const login=await fetch(base+'/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login:'teacher-test',password:'unit-test-secret'})});assert.equal(login.status,200);
  const raw=login.headers.get('set-cookie');assert.match(raw,/HttpOnly/);assert.match(raw,/SameSite=Lax/);const cookie=raw.split(';')[0],headers={Cookie:cookie,'Content-Type':'video/webm'};
  assert.equal((await fetch(base+'/api/admin/session',{headers:{Cookie:cookie}}).then(r=>r.json())).authenticated,true);
  assert.equal((await fetch(base+'/api/exports/pages',{method:'POST',headers:{Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(exportBody)})).status,200);
  const bytes=Buffer.concat([Buffer.from([0x1a,0x45,0xdf,0xa3]),Buffer.from('range-test-data')]);
  assert.equal((await fetch(base+'/api/lesson-videos/lesson-01?name=example.webm',{method:'PUT',headers,body:bytes})).status,200);
  api=createTeacherAPI(options);assert.equal((await fetch(base+'/api/admin/session',{headers:{Cookie:cookie}}).then(r=>r.json())).authenticated,true);
  await fetch(base+'/api/admin/logout',{method:'POST',headers:{Cookie:cookie}});assert.equal((await fetch(base+'/api/admin/session',{headers:{Cookie:cookie}}).then(r=>r.json())).authenticated,false);
  assert.equal((await fetch(base+'/.local/teacher-account.json')).status,403);
 }finally{await new Promise(resolve=>server.close(resolve));await fs.rm(directory,{recursive:true,force:true});}
});
