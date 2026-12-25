import content from '../data/lessons/lesson04-content.json';
import {bindDataTypeLabs} from './Lesson04Labs.js';
import {highlightJavaScript} from './CodeEditor.js';
export function renderLesson04(container){
 container.innerHTML='<article class="lesson04-content lesson04-reading">'+content.theory+'</article>';
 container.querySelector('#kirish > .inline-flex')?.remove();
 const topicHeading=container.querySelector('#kirish h1');
 if(topicHeading)topicHeading.textContent='Ma’lumot turlari';
 container.querySelectorAll('pre').forEach((pre,i)=>{
  if(pre.id||pre.querySelector('[id]'))return;
  const code=pre.textContent;pre.dataset.source=code;
  pre.insertAdjacentHTML('afterend','<div class="lesson04-code-actions"><button type="button" class="ghost-button" data-copy-code="'+i+'">Nusxalash</button><button type="button" class="ghost-button" data-edit-code="'+i+'">O‘zgartirib sinash ↓</button></div>');
  pre.innerHTML='<code>'+highlightJavaScript(code)+'</code>';
 });
}
export function bindLesson04(container,{editCode,notify,projectContainer}){
 bindDataTypeLabs(container,projectContainer);
 const blocks=[...container.querySelectorAll('pre')];
 container.querySelectorAll('[data-copy-code]').forEach(button=>button.onclick=async()=>{
  try{await navigator.clipboard.writeText(blocks[Number(button.dataset.copyCode)].dataset.source);notify('Kod nusxalandi');}
  catch{notify('Kodni belgilab, Ctrl+C yordamida nusxalang.');}
 });
 container.querySelectorAll('[data-edit-code]').forEach(button=>button.onclick=()=>editCode(blocks[Number(button.dataset.editCode)].dataset.source));
}
export function renderLesson04Notes(container,state,persist){
 container.innerHTML='<div class="lesson04-content">'+content.notes+'</div>';
 const checks=container.querySelectorAll('.skill-checkbox');
 const saved=state.labStorage.lesson04Skills||[];
 const update=()=>{
  const values=[...checks].map((cb,i)=>cb.checked?i:-1).filter(i=>i>=0);
  state.labStorage.lesson04Skills=values;
  const percent=Math.round(values.length/checks.length*100);
  container.querySelector('#skillsPercentText').textContent=percent+'%';
  container.querySelector('#skillsProgressBar').style.width=percent+'%';
 };
 checks.forEach((cb,i)=>{cb.checked=saved.includes(i);cb.onchange=()=>{update();persist();};});update();
}
export function lesson04PracticeProgress(container,record){
 const update=()=>{
  const first=record.practice.filter(i=>i<8).length;
  const el=container.querySelector('.lesson04-task-progress');
  el.querySelector('span').textContent='Mustaqil bajariladigan topshiriqlar: '+first+'/8 · Jami: '+record.practice.length+'/'+content.tasks.length;
  el.querySelector('progress').value=record.practice.length;
 };
 container.insertAdjacentHTML('afterbegin','<p class="lesson04-task-progress" role="status"><span></span><progress max="'+content.tasks.length+'" value="0" aria-label="Topshiriqlar bajarilishi"></progress></p>');update();container.onchange=update;
}
