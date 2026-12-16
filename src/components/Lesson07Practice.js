import content from '../data/lessons/lesson07-content.json';
import {createExecution} from './codeRunner.js';
import {equalResult} from '../services/exerciseChecker.js';

export function bindMathPractice(root,{state,record,persist,onLearningChange}){
 const el=id=>root.querySelector('#'+id);let index=0,execution;
 const task=()=>content.tasks[index],key=()=>`lesson07-practice-${index}`;
 const input=el('taskUserAnswer');
 input.addEventListener('input',()=>{state.exerciseDrafts[key()]=input.value;persist();});
 function renderTask(){
  execution?.stop();el('taskCounterBadge').textContent=`Topshiriq ${index+1}/${content.tasks.length}`;
  el('taskDiffBadge').textContent=task().diff;el('taskPromptText').textContent=task().prompt;
  input.value=state.exerciseDrafts[key()]??'';el('taskFeedbackBox').classList.add('hidden');el('taskSolutionBox').classList.add('hidden');el('taskSolutionBox').textContent=task().sol;
 }
 function finish(passed,message){
  const feedback=el('taskFeedbackBox');feedback.textContent=message;feedback.dataset.result=passed?'correct':'incorrect';
  if(passed){record.practice=[...new Set([...record.practice,index])];const checkbox=root.parentElement.querySelector('[data-practice="'+index+'"]');if(checkbox)checkbox.checked=true;onLearningChange();}
  persist();execution?.stop();
 }
 function checkTaskAnswer(){
  execution?.stop();const value=input.value.trim(),feedback=el('taskFeedbackBox');feedback.classList.remove('hidden');
  if(!value){feedback.textContent='Avval javobingizni kiriting!';return;}
  const random=index===8||index===15,current=index;
  if(!random&&Number.isFinite(Number(value))){const passed=equalResult(Number(value),Number(task().expected));finish(passed,passed?'✓ Barakalla! Javobingiz to‘g‘ri!':'Qayta urinib ko‘ring yoki namunaviy yechimni oching.');return;}
  const variable=[...value.matchAll(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)\s*=/g)].at(-1)?.[1];
  const code=/\b(?:console|let|const|var|return)\b|;/.test(value)?value:`console.log(${value});`;
  const source=`function solve(seed){const saved=Math.random;Math.random=()=>seed;const logs=[];const console={log:(...values)=>logs.push(values[0])};try{${code}\nreturn Number(logs.length?logs.at(-1):${variable||'undefined'});}finally{Math.random=saved;}}`;
  const expected=random?(index===8?[1,26,50]:[10,18,25]):[Number(task().expected)];
  const seeds=random?[0,.5,.999999999]:[.5];feedback.textContent='Tekshirilmoqda…';
  execution=createExecution({source,mode:'check',tests:seeds.map(seed=>({args:[seed]})),timeout:2500,onMessage:message=>{
   if(!root.isConnected||index!==current)return;
   if(message.type==='results'){const passed=message.actual.length===expected.length&&message.actual.every((value,i)=>equalResult(value,expected[i]));finish(passed,passed?'✓ Barakalla! Javobingiz to‘g‘ri!':'Qayta urinib ko‘ring yoki namunaviy yechimni oching.');}
   if(['error','timeout'].includes(message.type))finish(false,'Xatolik: '+message.text);
  }});
 }
 renderTask();
 return {checkTaskAnswer,toggleTaskSolution:()=>el('taskSolutionBox').classList.toggle('hidden'),prevTask:()=>{index=(index-1+content.tasks.length)%content.tasks.length;renderTask();},nextTask:()=>{index=(index+1)%content.tasks.length;renderTask();}};
}
