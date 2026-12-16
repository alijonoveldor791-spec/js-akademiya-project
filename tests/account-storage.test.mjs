import test from 'node:test';
import assert from 'node:assert/strict';
import {setStorageAccount,loadState,saveState} from '../src/lib/storage.js';

test('learner notes and drafts stay separate when accounts change; guest progress remains available',()=>{
 const values=new Map(),previous=globalThis.localStorage;
 globalThis.localStorage={getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)};
 try{
  setStorageAccount(null);let state=loadState();state.notes['lesson-01']='guest note';saveState(state);
  setStorageAccount('FirstUser');state=loadState();assert.equal(state.notes['lesson-01'],undefined);state.notes['lesson-01']='private note';state.drafts['lesson-01']='let x = 1;';saveState(state);
  setStorageAccount('secondUser');assert.equal(loadState().notes['lesson-01'],undefined);assert.equal(loadState().drafts['lesson-01'],undefined);
  setStorageAccount('FIRSTUSER');assert.equal(loadState().notes['lesson-01'],'private note');assert.equal(loadState().drafts['lesson-01'],'let x = 1;');
  setStorageAccount(null);assert.equal(loadState().notes['lesson-01'],'guest note');
 }finally{setStorageAccount(null);if(previous===undefined)delete globalThis.localStorage;else globalThis.localStorage=previous;}
});
