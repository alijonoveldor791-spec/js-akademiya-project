import content from '../data/lessons/lesson07-content.json';
import {bindLesson07Labs} from './Lesson07Labs.js';
import {highlightJavaScript} from './CodeEditor.js';

export function renderLesson07(container){
 container.innerHTML=`<article class="lesson07-content" aria-label="Math kutubxonasi darsi"><div class="math-intro">${content.intro||''}</div>${content.theory}</article>`;
}
export function mountLesson07(container,context){
 const theory=container.querySelector('#theoryExtras .lesson07-content');
 const practice=document.createElement('div');practice.className='lesson07-content';practice.innerHTML=content.practice;container.querySelector('#practiceTasks').prepend(practice);
 const notes=document.createElement('div');notes.id='lesson07Notes';notes.className='lesson07-content';notes.innerHTML=content.notes;container.querySelector('#notesPanel').append(notes);
 const roots=[theory,practice,notes];
 for(const root of roots){
  root.querySelectorAll('[id]').forEach(element=>{
   if(/Val$|Area$|Circum$|Res$|Result|Angle$|Log\d?$|Log1p$|Bit\d+$|Output$|Out$/.test(element.id))element.setAttribute('data-live-result','');
   if(element.classList.contains('hidden')&&!element.matches('input,button,select'))element.setAttribute('data-reveal','');
  });
  root.querySelectorAll('pre').forEach(pre=>{if(!pre.id&&!pre.querySelector('[id]'))pre.innerHTML=`<code>${highlightJavaScript(pre.textContent)}</code>`;});
 }
 theory.querySelectorAll('#univArg1Wrap,#univArg2Wrap').forEach(element=>element.setAttribute('data-reveal',''));
 bindLesson07Labs(roots,context);
}
