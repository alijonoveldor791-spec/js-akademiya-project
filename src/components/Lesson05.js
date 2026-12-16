import content from '../data/lessons/lesson05-content.json';
import {bindLesson05Labs} from './Lesson05Labs.js';
import {highlightJavaScript} from './CodeEditor.js';

export function renderLesson05(container){
 container.innerHTML=`<article class="lesson05-content" aria-label="Arifmetik operatorlar darsi">${content.theory}</article>`;
 const root=container.querySelector('.lesson05-content');
 root.querySelectorAll('[id$="Display"],[id$="Result"],[id$="Count"],#concatResultValue,#concatResultType,#compoundXVal,#squareAreaCenter,#cubeVolSvgText,#compoundLogBox,#stepExprDisplay,#evenOddExpr,#hpResultLine').forEach(el=>el.classList.add('arithmetic-live'));
 root.querySelectorAll('[id^="out-"]').forEach(el=>el.classList.add('console'));
 root.querySelectorAll('pre').forEach((pre,index)=>{
  if(pre.id||pre.querySelector('[id]'))return;
  const source=pre.textContent;pre.dataset.source=source;
  pre.innerHTML=`<code>${highlightJavaScript(source)}</code>`;
  pre.insertAdjacentHTML('afterend',`<div class="arithmetic-code-actions"><button type="button" class="ghost-button" data-arithmetic-copy="${index}">Nusxalash</button><button type="button" class="ghost-button" data-arithmetic-edit="${index}">O‘zgartirib sinash</button></div>`);
 });
}
export function bindLesson05(container,{editCode,notify}){
 const root=container.querySelector('.lesson05-content');
 bindLesson05Labs(root);
 const samples=[...root.querySelectorAll('pre')];
 root.querySelectorAll('[data-arithmetic-copy]').forEach(button=>button.onclick=async()=>{
  try{await navigator.clipboard.writeText(samples[Number(button.dataset.arithmeticCopy)].dataset.source);notify('Kod nusxalandi');}
  catch{notify('Kodni belgilab, Ctrl+C yordamida nusxalang.');}
 });
 root.querySelectorAll('[data-arithmetic-edit]').forEach(button=>button.onclick=()=>editCode(samples[Number(button.dataset.arithmeticEdit)].dataset.source));
}
