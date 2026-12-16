import path from 'node:path';
import {randomBytes,randomUUID,createHash} from 'node:crypto';
import {lessons} from '../../src/data/curriculum.js';
import {normalizeState} from '../../src/lib/storage.js';
import {curriculumBank,questionTopic} from '../topics.mjs';

const json=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
const hash=value=>createHash('sha256').update(String(value)).digest('hex');
function shuffled(values){const result=[...values];for(let i=result.length-1;i>0;i--){const j=randomBytes(4).readUInt32BE()% (i+1);[result[i],result[j]]=[result[j],result[i]];}return result;}

export function createTestHandlers({dataDir,readJSON,atomicJSON,requireAuth,requireAdmin,bodyJSON,fail,progressFile,sourceDir=path.resolve('src/data/tests')}){
 const deliveries=new Map(),localDir=path.join(dataDir,'tests');
 const bankPath=(id,local=false)=>path.join(local?localDir:sourceDir,`${id}.json`);
 async function bank(id){const lesson=lessons.find(l=>l.id===id);if(!lesson)return null;const result=await readJSON(bankPath(id,true),null)||await readJSON(bankPath(id),null)||curriculumBank(lesson);return {...result,questions:(result.questions||[]).map(q=>({...q,topic:questionTopic(q,lesson)}))};}
 function userKey(profile){return hash(profile.id||profile.email||profile.login);}
 async function handle(req,res,url){
  const adminList=url.pathname==='/api/admin/tests'&&req.method==='GET';
  const adminUpdateMatch=url.pathname.match(/^\/api\/admin\/tests\/((?:lesson|setup)-\d{2})$/),adminUpdate=Boolean(adminUpdateMatch&&req.method==='PUT');
  const studentGetMatch=url.pathname.match(/^\/api\/tests\/((?:lesson|setup)-\d{2})$/),studentGet=Boolean(studentGetMatch&&req.method==='GET');
  const studentSubmitMatch=url.pathname.match(/^\/api\/tests\/((?:lesson|setup)-\d{2})\/submit$/),studentSubmit=Boolean(studentSubmitMatch&&req.method==='POST');
  if(!adminList&&!adminUpdate&&!studentGet&&!studentSubmit)return false;
  if(adminList){requireAdmin(req);const result=[];for(const lesson of lessons){const item=await bank(lesson.id);if(item?.questions?.length)result.push(item);}return json(res,200,{tests:result});}
  if(adminUpdate){requireAdmin(req);const lessonId=adminUpdateMatch[1];if(!lessons.some(item=>item.id===lessonId))throw fail(404,'Dars topilmadi.');const input=await bodyJSON(req,32768),item=await bank(lessonId);if(!item)throw fail(404,'Test banki topilmadi.');const question=item.questions.find(value=>value.id===input.questionId);if(!question)throw fail(404,'Savol topilmadi.');
   if(input.action==='approve')question.status='approved';else if(input.action==='reject')question.status='rejected';else if(input.action==='edit'){
    const next=input.question;if(!next||typeof next.question!=='string'||!Array.isArray(next.options)||next.options.length!==question.options.length||!Number.isInteger(next.answer)||next.answer<0||next.answer>=next.options.length||typeof next.explanation!=='string')throw fail(400,'Savol maвЂ™lumotlari notoвЂgвЂri.');
    question.question=next.question.slice(0,1200);question.code=typeof next.code==='string'?next.code.slice(0,4000):'';question.options=next.options.map(value=>String(value).slice(0,500));question.answer=next.answer;question.explanation=next.explanation.slice(0,1200);question.status='draft';
   }else throw fail(400,'Amal turi notoвЂgвЂri.');
   item.version=hash(JSON.stringify(item.questions.map(({status,...value})=>({status,...value})))).slice(0,16);item.updatedAt=new Date().toISOString();await atomicJSON(bankPath(lessonId,true),item);return json(res,200,{question,version:item.version});
  }
  const profile=requireAuth(req);if(profile.role!=='student')throw fail(403,'Testlar faqat oвЂquvchilar uchun.');
  if(studentGet){const lessonId=studentGetMatch[1];if(!lessons.some(item=>item.id===lessonId))throw fail(404,'Dars topilmadi.');const item=await bank(lessonId),approved=(item?.questions||[]).filter(value=>value.status==='approved'),requested=new Set((url.searchParams.get('topics')||'').split(',').filter(Boolean)),filtered=requested.size?approved.filter(value=>requested.has(value.topic.id)):approved,questions=filtered.length?filtered:approved;if(!questions.length)return json(res,200,{available:false});
   const ordered=shuffled(questions).map(question=>{const optionOrder=shuffled(question.options.map((_,index)=>index));return {questionId:question.id,topic:question.topic,difficulty:question.difficulty,type:question.type,question:question.question,code:question.code||'',options:optionOrder.map(index=>question.options[index]),optionOrder};});
   const deliveryId=randomBytes(24).toString('hex');for(const [key,value] of deliveries)if(value.expires<Date.now())deliveries.delete(key);deliveries.set(deliveryId,{user:userKey(profile),lessonId,version:item.version||'1',questions:ordered,source:questions,expires:Date.now()+30*60*1000});
   return json(res,200,{available:true,deliveryId,version:item.version||'1',topics:item.topics||[],questions:ordered.map(({optionOrder,...question})=>question)});
  }
  const input=await bodyJSON(req,16384),delivery=deliveries.get(input.deliveryId);if(!delivery||delivery.expires<Date.now()||delivery.user!==userKey(profile)||delivery.lessonId!==studentSubmitMatch[1])throw fail(400,'Test sessiyasi eskirgan. Testni qayta oching.');
  if(!input.answers||typeof input.answers!=='object'||Array.isArray(input.answers))throw fail(400,'Javoblar notoвЂgвЂri yuborildi.');
  const qById=new Map(delivery.source.map(question=>[question.id,question]));let correct=0;const answers={},wrong=[],byTopic={};
  for(const delivered of delivery.questions){const question=qById.get(delivered.questionId),choice=input.answers[question.id];if(!Number.isInteger(choice)||choice<0||choice>=delivered.options.length)throw fail(400,'Har bir savolga bitta javob tanlang.');const originalIndex=delivered.optionOrder[choice],isCorrect=originalIndex===question.answer;if(isCorrect)correct++;else wrong.push(question.id);
   const topic=question.topic;byTopic[topic.id]??={name:topic.name,correct:0,total:0};byTopic[topic.id].total++;if(isCorrect)byTopic[topic.id].correct++;
   answers[question.id]={selected:choice,selectedText:delivered.options[choice],correctIndex:delivered.optionOrder.indexOf(question.answer),correctText:question.options[question.answer],question:question.question,code:question.code||'',explanation:question.explanation,topic};
  }
  const attempt={attemptId:randomUUID(),userId:profile.id,lessonId:delivery.lessonId,at:new Date().toISOString(),version:delivery.version,answers,correct,total:delivery.questions.length,score:Math.round(correct/delivery.questions.length*100),byTopic,wrong:wrong.map(questionId=>{const answer=answers[questionId];return {questionId,chosen:answer.selectedText,correct:answer.correctText};})};
  deliveries.delete(input.deliveryId);const key=userKey(profile),attemptFile=path.join(dataDir,'attempts',`${key}.json`),attempts=await readJSON(attemptFile,[]);attempts.push(attempt);await atomicJSON(attemptFile,attempts.slice(-300));
  const progressPath=progressFile?progressFile(profile):path.join(dataDir,'progress',`${key}.json`),progress=normalizeState(await readJSON(progressPath,{}));progress.records[delivery.lessonId]??={startedAt:attempt.at,practice:[],quiz:null,attempts:0,tests:{}};progress.records[delivery.lessonId].tests??={};progress.records[delivery.lessonId].tests[delivery.version]={attemptId:attempt.attemptId,at:attempt.at,score:attempt.score,byTopic};await atomicJSON(progressPath,progress);
  return json(res,200,{attempt});
 }
 return {handle,findAttempt:async(profile,attemptId)=>{const rows=await readJSON(path.join(dataDir,'attempts',`${userKey(profile)}.json`),[]);return rows.find(item=>item.attemptId===attemptId)||null;},userKey};
}
