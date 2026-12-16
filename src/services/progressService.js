import { lessons } from '../data/curriculum.js';
export function recordFor(state,id){
 const r=state.records[id];
 if(!r||typeof r!=='object'||Array.isArray(r))state.records[id]={startedAt:new Date().toISOString(),practice:[],quiz:null,attempts:0,tests:{}};
 const record=state.records[id];if(!Array.isArray(record.practice))record.practice=[];
 if(!record.tests||typeof record.tests!=='object'||Array.isArray(record.tests))record.tests={};
 const lesson=lessons.find(item=>item.id===id);
 // Only the rewritten lesson's old assessment is retired; notes and code stay intact.
 if(['setup-01','lesson-04','lesson-05','lesson-06','lesson-07'].includes(id)&&record.contentVersion!==lesson.schemaVersion){
  record.practice=[];record.quiz=null;record.quizHistory=[];record.attempts=0;record.completedAt=null;
  record.contentVersion=lesson.schemaVersion;
  state.completed=state.completed.filter(item=>item!==id);state.setupChecks[id]=[];
 }
 record.practice=lesson?.week===0?[]:[...new Set(record.practice.filter(x=>Number.isInteger(x)&&x>=0&&x<(lesson?.practices?.length??3)))];
 if(!Number.isFinite(Date.parse(record.startedAt)))record.startedAt=new Date().toISOString();
 if(lesson?.week===0){
  record.quiz=null;
 }else if(record.quiz){
  const q=record.quiz;
  if(!Array.isArray(q.answers)||q.answers.length!==(lesson?.quiz?.length??5)||!q.answers.every((x,i)=>Number.isInteger(x)&&x>=0&&x<(lesson?.quiz?.[i]?.options?.length??3)))record.quiz=null;
  else q.score=Math.min(lesson?.quiz?.length??5,Math.max(0,Number(q.score)||0));
 }
 return record;
}
export function setupReady(state,lesson){
 if(lesson.week!==0)return true;
 const checks=state.setupChecks[lesson.id];
 const all=Array.isArray(checks)&&lesson.checks.every((_,i)=>checks.includes(i));
 if(!all)return false;
 if(lesson.id==='setup-03')return /^v\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(state.versions.node||'')&&/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(state.versions.npm||'');
 if(lesson.id==='setup-06')return state.completed.includes('setup-03');
 return true;
}
export function completionAllowed(state,lesson){
 if((lesson.week>0||Number(String(lesson.number).split('.')[1])>3)&&!state.completed.includes('setup-03'))return false;
 if(lesson.week===0)return setupReady(state,lesson);
 const record=recordFor(state,lesson.id);
 const newestTest=Object.values(record.tests||{}).filter(value=>value&&typeof value==='object').sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0))[0];
 const assessmentPassed=newestTest?Number(newestTest.score)>=70:(record.quiz?.score||0)>=Math.ceil(lesson.quiz.length*0.8);
 return record.practice.length>=lesson.practices.length&&assessmentPassed&&lesson.exerciseIds.every(id=>state.exerciseResults[id]?.passed);
}
export function mastery(state,lesson){
 if(lesson.week===0){
  if(state.completed.includes(lesson.id))return 100;
  const checks=Array.isArray(state.setupChecks[lesson.id])?state.setupChecks[lesson.id]:[];
  const total=lesson.checks?.length||0;
  if(!total)return 0;
  const done=checks.filter(x=>Number.isInteger(x)&&x>=0&&x<total).length;
  const pct=Math.round((done/total)*100);
  return setupReady(state,lesson)?pct:Math.min(90,pct);
 }
 const record=recordFor(state,lesson.id);
 const practice=record.practice.length/lesson.practices.length;
 const newestTest=Object.values(record.tests||{}).filter(value=>value&&typeof value==='object').sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0))[0];
 const quiz=newestTest?Number(newestTest.score)/100:(record.quiz?.score||0)/lesson.quiz.length;
 const exercise=lesson.exerciseIds.length?lesson.exerciseIds.filter(id=>state.exerciseResults[id]?.passed).length/lesson.exerciseIds.length:practice;
 return Math.round((practice+quiz+exercise)/3*100);
}
