import content from '../data/lessons/lesson06-content.json';
import {createExecution} from './codeRunner.js';
import {attachCodeEditor} from './CodeEditor.js';

export function bindConversionPractice(root,{state,record,persist,onLearningChange}){
 const el=id=>root.querySelector('#'+id);
 const editor=el('taskUserCode');editor.classList.add('editor');attachCodeEditor(editor);
 let index=0,execution=null;
 const key=()=>`lesson06-practice-${index}`;
 const task=()=>content.tasks[index];
 editor.addEventListener('input',()=>{state.exerciseDrafts[key()]=editor.value;persist();});
 function renderPracticeTask(){
  execution?.stop();
  el('taskCounterLabel').textContent=`Topshiriq ${index+1}/${content.tasks.length}`;
  el('taskLevelBadge').textContent=task().level;el('taskTitle').textContent=task().title;el('taskDesc').textContent=task().desc;
  editor.value=state.exerciseDrafts[key()]??task().starter;editor.dispatchEvent(new Event('input'));
  el('taskSampleBox').textContent=task().starter;el('taskSampleBox').classList.add('hidden');el('taskFeedback').classList.add('hidden');
  el('prevTaskBtn').disabled=index===0;el('nextTaskBtn').disabled=index===content.tasks.length-1;
 }
 function changePracticeTask(delta){index=Math.max(0,Math.min(content.tasks.length-1,index+delta));renderPracticeTask();}
 function togglePracticeSample(){el('taskSampleBox').classList.toggle('hidden');}
 function checkPracticeTask(){
  execution?.stop();const current=index;const logs=[];const feedback=el('taskFeedback');feedback.classList.remove('hidden');feedback.textContent='Tekshirilmoqda…';
  execution=createExecution({source:editor.value,timeout:2500,onMessage:message=>{
   if(!root.isConnected||current!==index)return;
   if(message.type==='log')logs.push(message.text);
   if(message.type==='ready'){
    const output=logs.join(' | '),passed=output===task().expected;
    feedback.textContent=passed?`✓ Ajoyib! Konsol natijasi: ${output}`:`Natija: ${output||'(chiqish yo‘q)'}. Kutilgan natija: ${task().expected}`;
    if(passed){record.practice=[...new Set([...record.practice,index])];const checkbox=root.parentElement.querySelector('[data-practice="'+index+'"]');if(checkbox)checkbox.checked=true;onLearningChange();}
    persist();execution?.stop();
   }
   if(['error','timeout'].includes(message.type)){feedback.textContent='Xatolik: '+message.text;execution?.stop();}
  }});
 }
 renderPracticeTask();
 return {changePracticeTask,togglePracticeSample,checkPracticeTask};
}
