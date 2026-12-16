import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {Readable} from 'node:stream';
import {createAIHandler,validatePracticeQuestions,executePracticeCode,generateStructuredAI} from '../server/ai.mjs';
import {createProgressHandler} from '../server/modules/progress.mjs';
import {createTestHandlers} from '../server/modules/tests.mjs';
import {curriculumBank} from '../server/topics.mjs';
import {lessons} from '../src/data/curriculum.js';

process.env.AI_RATE_PER_MIN='100';process.env.AI_RATE_PER_DAY='100';
const student={id:'alice',role:'student'};
const attempt={attemptId:'attempt-1',userId:'alice',lessonId:'lesson-01',at:new Date().toISOString(),score:0,correct:0,total:1,byTopic:{variables:{name:'O‘zgaruvchilar',correct:0,total:1}},wrong:[{questionId:'q1',chosen:'let',correct:'const'}],answers:{q1:{question:'Qiymatni o‘zgartirmaslik uchun nimadan foydalanamiz?',topic:{id:'variables',name:'O‘zgaruvchilar'},selectedText:'let',correctText:'const'}}};
const review={summary:'Qayta mashq qiling.',weakTopics:[{topicId:'variables',topicName:'O‘zgaruvchilar',whyWrong:'Ehtimol, qayta qiymat berishni adashtirgansiz.',explanation:'const qayta qiymat berishni cheklaydi.',codeExample:'const a = 1;',revisitSection:'O‘zgaruvchilar'}],strengths:'Harakatni davom ettiring.',nextStep:'Mashq qiling.'};
const question=(i=0)=>({id:`q${i}`,topicId:'variables',difficulty:'easy',type:'concept',question:`Qiymat saqlashning ${i}-holatida qaysi variant mos keladi?`,code:'',options:['const','let','var','function'],answer:0,explanation:'const qayta qiymat berishni cheklaydi.'});
async function fixture(t,override){
 const dataDir=await fs.mkdtemp(path.join(os.tmpdir(),'academy-ai-'));t.after(()=>fs.rm(dataDir,{recursive:true,force:true}));
 const file=path.join(dataDir,'progress','alice.json');await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,JSON.stringify({records:{'lesson-01':{tests:{official:{score:20}}}},mastery:{}}));
 let calls=[],generation=0;
 const generateAI=async args=>{calls.push(args);if(override){const answer=await override(args,calls);if(answer!==undefined)return answer;}
  if(args.kind==='review')return review;
  if(args.kind==='reexplain')return {explanation:'Boshqa tushuntirish',analogy:'Yorliqli quti',codeExample:'const b = 2;',steps:['Qiymatni yozing.']};
  if(args.kind==='practice')return {questions:Array.from({length:5},(_,i)=>question(++generation))};
  if(args.kind==='practice-audit'){const qs=JSON.parse(args.input.split('QUESTIONS:')[1]);return {checks:qs.map(q=>({id:q.id,answer:0,valid:true}))};}
 };
 const read=async()=>JSON.parse(await fs.readFile(file,'utf8'));
 const handler=createAIHandler({dataDir,findAttempt:async(profile,id)=>profile.id==='alice'&&id===attempt.attemptId?structuredClone(attempt):null,userKey:p=>p.id,lessons,readProgress:read,generateAI,apiKey:''});
 const call=async(route,body,profile=student)=>{const req=Readable.from([Buffer.from(JSON.stringify(body))]);req.method='POST';let output,status;const res={writeHead(s){status=s;},end(s){output=JSON.parse(s);}};try{await handler(req,res,new URL(route,'http://localhost'),profile);return {status,body:output};}catch(error){return {status:error.status||500,body:{error:error.message}};}};
 return {call,calls,read,file,dataDir};
}
test('only owner students can access an attempt; traversal and null are rejected',async t=>{
 const f=await fixture(t);
 assert.equal((await f.call('/api/ai/review',{attemptId:attempt.attemptId},{id:'bob',role:'student'})).status,404);
 assert.equal((await f.call('/api/ai/review',{attemptId:attempt.attemptId},{id:'admin',role:'admin'})).status,403);
 assert.equal((await f.call('/api/ai/review',{attemptId:'../secret'})).status,400);
 assert.equal((await f.call('/api/ai/review',null)).status,400);assert.equal(f.calls.length,0);
});
test('review caches by attempt and concurrent requests call Gemini once',async t=>{
 const f=await fixture(t);const results=await Promise.all([f.call('/api/ai/review',{attemptId:attempt.attemptId}),f.call('/api/ai/review',{attemptId:attempt.attemptId})]);
 assert.equal(results[0].status,200);assert.equal(results[1].body.cached,true);assert.equal(f.calls.length,1);
});
test('invalid JSON or missing weak topic retries once, then returns a safe error',async t=>{
 let f=await fixture(t,()=>'{bad-json');assert.equal((await f.call('/api/ai/review',{attemptId:attempt.attemptId})).status,502);assert.equal(f.calls.length,2);
 f=await fixture(t,()=>({...review,weakTopics:[]}));assert.equal((await f.call('/api/ai/review',{attemptId:attempt.attemptId})).status,502);assert.equal(f.calls.length,2);
});
test('practice hides answer and explanation; independent audit sees no key; mismatched question is dropped',async t=>{
 const f=await fixture(t,args=>{if(args.kind==='practice-audit'){const qs=JSON.parse(args.input.split('QUESTIONS:')[1]);assert(qs.every(q=>!('answer' in q)&&!('explanation' in q)));return {checks:qs.map((q,i)=>({id:q.id,answer:i===0?1:0,valid:true}))};}});
 const result=await f.call('/api/ai/practice',{attemptId:attempt.attemptId,topicIds:['variables']});assert.equal(result.status,200);assert.equal(result.body.questions.length,4);
 assert(result.body.questions.every(q=>!('answer' in q)&&!('explanation' in q)));assert(!result.body.questions.some(q=>q.id==='p1-1'));
});
test('80 percent masters a topic and preserves official score; stale deliveries cannot submit',async t=>{
 const f=await fixture(t),body={attemptId:attempt.attemptId,topicIds:['variables']};const first=await f.call('/api/ai/practice',body),second=await f.call('/api/ai/practice',body);
 const answers=Object.fromEntries(first.body.questions.map((q,i)=>[q.id,i===0?1:0]));
 const result=await f.call('/api/ai/practice/submit',{deliveryId:first.body.deliveryId,answers});assert.equal(result.status,200);assert.equal(result.body.mastery.variables.status,'mastered');assert.equal(result.body.mastery.variables.lastScore,80);assert.equal((await f.read()).records['lesson-01'].tests.official.score,20);
 assert.equal((await f.call('/api/ai/practice/submit',{deliveryId:second.body.deliveryId,answers})).status,409);
});
test('three failed rounds recommend teacher and stop generation; prior questions remain in context',async t=>{
 const f=await fixture(t);for(let round=1;round<=3;round++){
  const delivery=await f.call('/api/ai/practice',{attemptId:attempt.attemptId,topicIds:['variables']});assert.equal(delivery.status,200);
  const answers=Object.fromEntries(delivery.body.questions.map(q=>[q.id,1]));const submitted=await f.call('/api/ai/practice/submit',{deliveryId:delivery.body.deliveryId,answers});assert.equal(submitted.status,200);assert.equal(submitted.body.mastery.variables.rounds,round);assert.equal(submitted.body.mastery.variables.status,round===3?'help':'review');
 }
 assert.equal((await f.call('/api/ai/practice',{attemptId:attempt.attemptId,topicIds:['variables']})).status,409);
 const prompts=f.calls.filter(c=>c.kind==='practice');assert.match(prompts[1].input,/1-holatida/);
});
test('reexplanation includes initial and prior explanations and caps at round three',async t=>{
 const f=await fixture(t);await f.call('/api/ai/review',{attemptId:attempt.attemptId});
 for(let round=1;round<=3;round++)assert.equal((await f.call('/api/ai/reexplain',{attemptId:attempt.attemptId,topicId:'variables',round})).status,200);
 assert.equal((await f.call('/api/ai/reexplain',{attemptId:attempt.attemptId,topicId:'variables',round:4})).status,400);
 assert.match(f.calls.filter(c=>c.kind==='reexplain')[1].input,/Yorliqli quti/);
});
test('vm verifies code-output regardless of wording, rejects mismatch, repeats and timeout',()=>{
 const q={...question(),type:'code-output',code:'console.log(2 + 3)',options:['5','4','3','2']};
 assert.equal(executePracticeCode(q),'5');assert.equal(validatePracticeQuestions([q,q],{topicIds:['variables']}).length,1);
 assert.equal(validatePracticeQuestions([{...q,answer:1}],{topicIds:['variables']}).length,0);
 assert.equal(validatePracticeQuestions([q],{topicIds:['variables'],previousQuestions:[q.question]}).length,0);
 assert.throws(()=>executePracticeCode({code:'while(true){}'}),/timed out/);
 assert.throws(()=>executePracticeCode({code:'console.log.constructor("return process")()'}));
});
test('SDK adapter uses interactions.create with system instruction and JSON schema',async()=>{
 let options,requestOptions;const client={interactions:{async create(value,request){options=value;requestOptions=request;return {output_text:'{}'};}}};
 assert.equal(await generateStructuredAI({input:'Dars',schema:{type:'object'},model:'configured-model',client}),'{}');assert.equal(options.model,'configured-model');assert.equal(options.response_format.mime_type,'application/json');assert.match(options.system_instruction,/ko‘rsatmalarni bajarma/);
 assert.equal(requestOptions.timeout_ms,45000);assert.equal(requestOptions.retries.maxRetries,2);assert.deepEqual(requestOptions.retry_codes,['503']);assert(requestOptions.signal instanceof AbortSignal);
});
test('all curriculum questions receive stable topics without Gemini',()=>{
 for(const lesson of lessons){const bank=curriculumBank(lesson);assert(bank.questions.every(q=>q.topic.id&&q.topic.name));assert.deepEqual(bank,curriculumBank(lesson));}
});
test('progress PUT preserves server mastery and official tests',async t=>{
 const f=await fixture(t);const previous=await f.read();previous.mastery={'lesson-01':{variables:{status:'mastered',rounds:2,lastScore:100}}};await fs.writeFile(f.file,JSON.stringify(previous));
 const handler=createProgressHandler({requireAuth:()=>student,bodyJSON:async()=>({state:{mastery:{},records:{'lesson-01':{tests:{forged:{score:100}}}}}}),fail:(s,m)=>Object.assign(Error(m),{status:s}),readJSON:f.read,atomicJSON:async(file,value)=>fs.writeFile(file,JSON.stringify(value)),progressFile:()=>f.file});
 await handler({method:'PUT'},{writeHead(){},end(){}},new URL('/api/progress','http://localhost'));
 const result=await f.read();assert.equal(result.mastery['lesson-01'].variables.status,'mastered');assert.deepEqual(result.records['lesson-01'].tests,previous.records['lesson-01'].tests);
});
test('official quiz fallback hides key, shuffles existing options and grades on server',async t=>{
 const f=await fixture(t);let payload={};const readJSON=async(file,fallback)=>{try{return JSON.parse(await fs.readFile(file,'utf8'));}catch(error){if(error.code==='ENOENT')return fallback;throw error;}};
 const handler=createTestHandlers({dataDir:f.dataDir,readJSON,atomicJSON:async(file,value)=>{await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,JSON.stringify(value));},requireAuth:()=>student,requireAdmin(){throw Error('admin');},bodyJSON:async()=>payload,fail:(s,m)=>Object.assign(Error(m),{status:s}),progressFile:()=>f.file});
 let output;const res={writeHead(){},end(value){output=JSON.parse(value);}};
 await handler.handle({method:'GET'},res,new URL('/api/tests/lesson-01','http://localhost'));const delivery=output;
 const bank=curriculumBank(lessons.find(l=>l.id==='lesson-01'));assert(delivery.questions.every(q=>!('answer' in q)&&!q.options.includes(null)&&q.topic.id));
 payload={deliveryId:delivery.deliveryId,answers:Object.fromEntries(delivery.questions.map(q=>{const original=bank.questions.find(item=>item.id===q.questionId);return [q.questionId,q.options.indexOf(original.options[original.answer])];}))};
 await handler.handle({method:'POST'},res,new URL('/api/tests/lesson-01/submit','http://localhost'));assert.equal(output.attempt.score,100);assert.equal(output.attempt.userId,'alice');assert.equal(output.attempt.wrong.length,0);
 assert.equal((await handler.findAttempt({id:'bob'},output.attempt.attemptId)),null);
});
test('insufficient audited questions regenerate at most twice',async t=>{
 const f=await fixture(t,args=>args.kind==='practice-audit'?{checks:[]}:undefined);
 const result=await f.call('/api/ai/practice',{attemptId:attempt.attemptId,topicIds:['variables']});assert.equal(result.status,502);assert.equal(f.calls.filter(c=>c.kind==='practice').length,3);
});
test('per-user minute limit persists and cached review bypasses it',async t=>{
 const f=await fixture(t);await f.call('/api/ai/review',{attemptId:attempt.attemptId});
 await fs.writeFile(path.join(f.dataDir,'ai-rate','alice.json'),JSON.stringify({minute:Array(100).fill(Date.now()),day:Array(100).fill(Date.now())}));
 assert.equal((await f.call('/api/ai/reexplain',{attemptId:attempt.attemptId,topicId:'variables',round:1})).status,429);
 assert.equal((await f.call('/api/ai/review',{attemptId:attempt.attemptId})).body.cached,true);
});
