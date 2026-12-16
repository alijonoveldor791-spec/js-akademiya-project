import content from '../data/lessons/lesson06-content.json';
import {bindLesson06Labs} from './Lesson06Labs.js';
import {highlightJavaScript} from './CodeEditor.js';

export function renderLesson06(container){
 container.innerHTML=`<article class="lesson06-content" aria-label="Matnni songa aylantirish darsi">${content.theory}</article>`;
}
export function mountLesson06(container,context){
 const theory=container.querySelector('#theoryExtras .lesson06-content');
 const practice=document.createElement('div');practice.className='lesson06-content';practice.innerHTML=content.practice;
 container.querySelector('#practiceTasks').prepend(practice);
 const notes=document.createElement('div');notes.id='lesson06Notes';notes.className='lesson06-content';notes.innerHTML=content.notes;
 container.querySelector('#notesPanel').append(notes);
 const roots=[theory,practice,notes];
 for(const root of roots){
  root.querySelectorAll('[id]').forEach(element=>{
   if(/Out|Val$|Result|Display|ScoreBig|StatusText/.test(element.id))element.setAttribute('data-live-result','');
   if(element.classList.contains('hidden')&&!element.matches('input,select,button'))element.setAttribute('data-reveal','');
  });
  root.querySelectorAll('pre').forEach(pre=>{
   if(pre.id||pre.querySelector('[id]'))return;
   const source=pre.textContent;
   if(!/^\s*</.test(source))pre.innerHTML=`<code>${highlightJavaScript(source)}</code>`;
  });
 }
 bindLesson06Labs(roots,context);
}
