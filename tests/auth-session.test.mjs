import test from 'node:test';
import assert from 'node:assert/strict';
import {loadTeacherSession,loginAccount,currentUser} from '../src/services/authService.js';

test('a delayed session response cannot undo a completed admin login',async()=>{
 const previousFetch=globalThis.fetch,previousWindow=globalThis.window;let finishSession;
 globalThis.window=new EventTarget();
 globalThis.fetch=async(url)=>url.endsWith('/session')?new Promise(resolve=>{finishSession=()=>resolve({ok:true,json:async()=>({authenticated:false,profile:null})});}):{ok:true,json:async()=>({authenticated:true,profile:{login:'admin',name:'Ustoz',role:'admin'}})};
 try{const pending=loadTeacherSession();await loginAccount('admin','secret-pass');finishSession();assert.equal((await pending).role,'admin');assert.equal(currentUser().role,'admin');}
 finally{globalThis.fetch=previousFetch;if(previousWindow===undefined)delete globalThis.window;else globalThis.window=previousWindow;}
});
