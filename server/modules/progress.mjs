import {normalizeState} from '../../src/lib/storage.js';

const respond=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));return true;};
export function createProgressHandler({requireAuth,bodyJSON,fail,readJSON,atomicJSON,progressFile}){
 return async function handle(req,res,url){
  if(url.pathname==='/api/progress'&&req.method==='GET'){
   const profile=requireAuth(req);if(profile.role!=='student')throw fail(403,'Progress faqat o‘quvchi hisobiga tegishli.');
   const value=await readJSON(progressFile(profile),null);return respond(res,200,{state:value?normalizeState(value):null});
  }
  if(url.pathname==='/api/progress'&&req.method==='PUT'){
   const profile=requireAuth(req);if(profile.role!=='student')throw fail(403,'Progress faqat o‘quvchi hisobiga tegishli.');
   const input=await bodyJSON(req,1024*1024);if(!input.state||typeof input.state!=='object')throw fail(400,'Progress ma’lumoti noto‘g‘ri.');
   const previous=normalizeState(await readJSON(progressFile(profile),{})),next=normalizeState(input.state);
   next.mastery=previous.mastery;
   for(const [id,record] of Object.entries(next.records)){record.tests=previous.records[id]?.tests||{};}
   for(const [id,record] of Object.entries(previous.records)){if(record.tests)next.records[id]={...record,...next.records[id],tests:record.tests};}
   await atomicJSON(progressFile(profile),next);return respond(res,200,{saved:true});
  }
  return false;
 };
}
