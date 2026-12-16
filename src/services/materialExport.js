import {lessons,exercises} from '../data/curriculum.js';
import {renderTheory,renderSetup,renderCodeNotes} from '../components/LessonViewer.js';
import {bindLesson04,renderLesson04Notes} from '../components/Lesson04.js';
import {bindLesson05} from '../components/Lesson05.js';
import {mountLesson06} from '../components/Lesson06.js';
import {mountLesson07} from '../components/Lesson07.js';
import {escapeHTML as e} from '../components/lessonText.js';
import {formatInlineJS as f,highlightJavaScript} from '../components/lessonText.js';
import {renderConditionalTask} from '../components/ConditionalPractice.js';
import {conditionalHomework} from '../data/lessons/conditionalPractice.js';
import {renderLabTracer} from '../components/InteractiveSimulators.js';
import conversionContent from '../data/lessons/lesson06-content.json';
import mathContent from '../data/lessons/lesson07-content.json';
import {renderExerciseDiagram} from '../components/ExerciseVisuals.js';
import {currentUser,loadTeacherSession} from './teacherService.js';

export const downloadIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';

async function svgToImage(svg){
 svg.style.setProperty('display','block','important');
 const rect=svg.getBoundingClientRect(),view=svg.viewBox?.baseVal;
 const width=Math.max(16,Math.min(1000,rect.width||view?.width||320)),height=Math.max(16,Math.min(1000,rect.height||(view?.height&&view?.width?width*view.height/view.width:180)));
 const clone=svg.cloneNode(true),originals=[svg,...svg.querySelectorAll('*')],copies=[clone,...clone.querySelectorAll('*')];
 for(let i=0;i<originals.length;i++){
  const style=getComputedStyle(originals[i]);
  for(const property of ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','opacity','color','background-color'])copies[i].style.setProperty(property,style.getPropertyValue(property));
  copies[i].style.visibility='visible';copies[i].style.animation='none';copies[i].style.transition='none';
 }
 clone.setAttribute('xmlns','http://www.w3.org/2000/svg');clone.setAttribute('width',width);clone.setAttribute('height',height);clone.style.maxWidth='none';clone.style.display='block';
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml;charset=utf-8'}));
 try{
  const image=new Image();image.src=url;await image.decode();
  const canvas=document.createElement('canvas');canvas.width=Math.ceil(width*2);canvas.height=Math.ceil(height*2);
  const context=canvas.getContext('2d');let surface=svg;
  while(surface&&['rgba(0, 0, 0, 0)','transparent'].includes(getComputedStyle(surface).backgroundColor))surface=surface.parentElement;
  context.fillStyle=surface?getComputedStyle(surface).backgroundColor:'#ffffff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image,0,0,canvas.width,canvas.height);
  const output=document.createElement('img');output.src=canvas.toDataURL('image/png');output.width=Math.round(width);output.height=Math.round(height);output.alt=svg.getAttribute('aria-label')||svg.querySelector('title')?.textContent||'Dars diagrammasi';
  svg.replaceWith(output);
 }finally{URL.revokeObjectURL(url);}
}
function designStyles(){
 return [...document.styleSheets].flatMap(sheet=>{try{return [...sheet.cssRules].filter(rule=>rule.type!==3).map(rule=>rule.cssText);}catch{return [];}}).join('\n');
}
async function inlineImages(content){
 await Promise.all([...content.querySelectorAll('img')].map(async image=>{
  if(image.getAttribute('src')?.startsWith('data:'))return;
  try{
   const url=new URL(image.getAttribute('src'),location.origin);if(url.origin!==location.origin)throw Error();
   const response=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error();
   const blob=await response.blob();if(!blob.type.startsWith('image/')||blob.size>8*1024*1024)throw Error();
   image.src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});image.removeAttribute('loading');image.removeAttribute('srcset');image.hidden=false;
  }catch{const fallback=document.createElement('p');fallback.className='tip';fallback.textContent=image.alt||'Dars tasviri';image.replaceWith(fallback);}
 }));
}
const exportStyles=`html,body{height:auto!important;overflow:visible!important}body{margin:0;background:var(--bg);color:var(--fg);-webkit-print-color-adjust:exact;print-color-adjust:exact}.export-material{width:100%;max-width:1080px;margin:auto;padding:24px;overflow-wrap:anywhere}.export-material>section{margin:24px 0}.export-material pre{white-space:pre-wrap;overflow-wrap:anywhere}.export-material img{max-width:100%;height:auto}.export-material details[open]>summary{margin-bottom:12px}.export-material *{animation:none!important;transition:none!important;content-visibility:visible!important}.export-cover{padding:24px}.export-subtitle{color:var(--muted)}.export-section-title{padding:16px 0;border-bottom:1px solid var(--border)}.export-material .lesson04-reading,.export-material .lesson05-content,.export-material .lesson06-content,.export-material .lesson07-content{overflow:visible!important}.export-material h1,.export-material h2,.export-material h3{break-after:avoid}.export-material tr,.export-material img{break-inside:avoid}.export-material [data-export-control]{pointer-events:none}@page{size:A4;margin:12mm}@media print{body{font-size:11px}.export-material{padding:0;max-width:none}.export-cover{break-after:page}.export-material .sticky{position:static!important}}`;
export async function buildMaterial(lesson,kind='bundle'){
 const host=document.createElement('div');host.dataset.exportHost='true';host.inert=true;host.className='learning-layout';Object.assign(host.style,{position:'fixed',left:'-100000px',top:'0',width:'1000px',opacity:'0',pointerEvents:'none'});
 host.innerHTML='<div id="theoryExtras"></div><div id="practiceTasks"></div><div id="notesPanel"></div>';document.body.append(host);
 try{
  const content=document.createElement('div');content.className='export-material';
  // Build the same lesson components for every download; no section is omitted.
  {
   renderTheory(host.querySelector('#theoryExtras'),lesson);
   const context={state:{labStorage:{},exerciseDrafts:{},setupChecks:{},versions:{node:'',npm:''}},record:{practice:[]},persist:()=>{},onLearningChange:()=>{},notify:()=>{},editCode:()=>{}};
   if(lesson.id==='lesson-04')bindLesson04(host.querySelector('#theoryExtras'),context);
   if(lesson.id==='lesson-05')bindLesson05(host.querySelector('#theoryExtras'),context);
   if(lesson.id==='lesson-06')mountLesson06(host,context);
   if(lesson.id==='lesson-07')mountLesson07(host,context);
   if(lesson.id==='lesson-04')renderLesson04Notes(host.querySelector('#notesPanel'),context.state,()=>{});
   content.insertAdjacentHTML('beforeend','<h2 class="export-section-title">Dars materiallari</h2>');
   content.append(...host.querySelector('#theoryExtras').childNodes);
   const setup=document.createElement('div');renderSetup(setup,lesson,context.state,()=>{});content.append(setup);
   if(lesson.code)content.insertAdjacentHTML('beforeend',`<section class="panel"><h2>Kod laboratoriyasi</h2><p>${f(lesson.practice||'Kodni yozing, ishga tushiring va natijasini tekshiring.')}</p><pre class="code-sample"><code>${highlightJavaScript(lesson.code)}</code></pre><p>${f(lesson.check||'')}</p></section>`);
   const codeNotes=document.createElement('div');renderCodeNotes(codeNotes,lesson);content.append(codeNotes);
   if(lesson.bug?.code)content.insertAdjacentHTML('beforeend',`<section class="panel"><h2>Xatolar laboratoriyasi</h2><pre class="code-sample"><code>${highlightJavaScript(lesson.bug.code)}</code></pre><details open><summary>Yordamchi ishora</summary><p>${f(lesson.bug.hint)}</p></details></section>`);
   const tracer=document.createElement('div');renderLabTracer(tracer,lesson.code||'');content.append(tracer);
  }
  {
   const tasks=lesson.week===0?lesson.steps.map(([level,task])=>({level,task})):lesson.practices;
   content.insertAdjacentHTML('beforeend',`<section class="panel"><h2 class="export-section-title">Amaliy topshiriqlar</h2>${tasks.map(task=>task.solution?renderConditionalTask(task):`<article class="exercise-card"><h3>${e(task.level)}</h3><p>${f(task.task)}</p></article>`).join('')}</section>`);
   content.append(...host.querySelector('#practiceTasks').childNodes);
   const practiceSource=lesson.id==='lesson-06'?conversionContent:lesson.id==='lesson-07'?mathContent:null;
   if(practiceSource)content.insertAdjacentHTML('beforeend',`<section class="panel"><h2>Barcha laboratoriya topshiriqlari va ko‘rsatmalari</h2>${practiceSource.tasks.map((task,index)=>`<article class="exercise-card"><h3>${index+1}. ${e(task.title||task.diff)}</h3><p>${f(task.desc||task.prompt)}</p><pre class="code-sample"><code>${highlightJavaScript(task.starter||task.sol||'')}</code></pre><p><b>Kutilgan natija:</b> ${e(task.expected)}</p></article>`).join('')}</section>`);
   content.insertAdjacentHTML('beforeend',`<section class="panel"><h2>Uyga vazifa</h2><p>${f(lesson.home||'Darsdagi amaliy mashqlarni mustaqil takrorlang.')}</p>${lesson.title==='if va else'?conditionalHomework.map(task=>renderConditionalTask(task)).join(''):''}</section>`);
   const assigned=exercises.filter(exercise=>lesson.exerciseIds.includes(exercise.id));
   if(assigned.length)content.insertAdjacentHTML('beforeend',`<section class="panel"><h2>Algoritmik mashqlar</h2>${assigned.map((exercise,i)=>`<article class="panel exercise-card"><h3>${i+1}-masala · ${e(exercise.id)} ${e(exercise.title||'')}</h3><p>${f(exercise.statement)}</p><div class="formula">${f(exercise.formula||'')}</div>${exercise.tests?.[0]?renderExerciseDiagram(exercise,exercise.tests[0].args):''}<h4>Bosqichma-bosqich yo‘riqnoma</h4><ol>${(exercise.steps||[]).map(step=>`<li>${f(step)}</li>`).join('')}</ol>${exercise.inputs?.length?`<p>Berilganlar: ${exercise.inputs.map(field=>e(field.name)+(field.integer?' (butun son)':'')+(field.min!==undefined?` ≥ ${e(field.min)}`:'')+(field.max!==undefined?` ≤ ${e(field.max)}`:'')).join('; ')}</p>`:''}${exercise.starter?`<pre class="code-sample">${e(exercise.starter)}</pre>`:''}${exercise.tests?.length?`<h4>Sinov misollari</h4><pre>${e(JSON.stringify(exercise.tests,null,2))}</pre>`:''}</article>`).join('')}</section>`);
   if(lesson.checks?.length)content.insertAdjacentHTML('beforeend',`<h2>O‘zingizni tekshiring</h2><ul>${lesson.checks.map(check=>`<li>${e(check)}</li>`).join('')}</ul>`);
  }
  if(host.querySelector('#notesPanel').textContent.trim()){content.insertAdjacentHTML('beforeend','<h2 class="export-section-title">Dars konspekti va ko‘rsatmalar</h2>');content.append(...host.querySelector('#notesPanel').childNodes);}
  host.append(content);
  content.querySelectorAll('script,style,iframe,video,audio,.arithmetic-code-actions,.lesson04-code-actions,.code-highlight').forEach(element=>element.remove());
  content.querySelectorAll('button').forEach(button=>{button.disabled=true;button.dataset.exportControl='';});
  content.querySelectorAll('input,select,textarea').forEach(element=>{
   const span=document.createElement('span');span.textContent=element.matches('[type=checkbox],[type=radio]')?(element.checked?'☑ ':'☐ '):element.tagName==='SELECT'?element.selectedOptions[0]?.textContent||'':element.value;
   span.className=element.className;span.setAttribute('style',element.getAttribute('style')||'');element.replaceWith(span);
  });
  content.querySelectorAll('details').forEach(element=>element.open=true);
  for(const svg of [...content.querySelectorAll('svg')])await svgToImage(svg);
  await inlineImages(content);
  content.querySelectorAll('*').forEach(element=>{
   for(const attribute of [...element.attributes])if(attribute.name.startsWith('on')||attribute.name==='inert')element.removeAttribute(attribute.name);
   if(element.tagName==='A'&&!/^https?:/i.test(element.getAttribute('href')||''))element.removeAttribute('href');
  });
  const title=`${lesson.title} — To‘liq dars to‘plami`;
  const theme=document.documentElement.dataset.theme==='light'?'light':'dark';
  const styles=designStyles().replace(/<\/style/gi,'<\\/style');
  return {title,element:content,html:`<!doctype html><html lang="uz" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:"><title>${e(title)}</title><style>${styles}\n${exportStyles}</style></head><body><main class="export-material"><header class="panel export-cover"><p>JAVASCRIPT AKADEMIYA</p><h1>${e(lesson.title)}</h1><p class="export-subtitle">Dars materiallari · Kod laboratoriyasi · Amaliy topshiriqlar · Uyga vazifa</p><p>Laboratoriyalar faylda ko‘rsatma va boshlang‘ich natijalari bilan berilgan. Kodni platformada yoki o‘z muhitingizda bajaring.</p></header>${content.innerHTML}</main></body></html>`};
 }finally{host.remove();}
}
function save(blob,name){const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}
async function designedWordDocument(html,title,id){
 const response=await fetch('/api/exports/pages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lessonId:id,kind:'bundle',html})});
 if(!response.ok){const data=await response.json().catch(()=>({}));throw Error(data.error||'Word hujjati yaratilmadi.');}
 const {pages}=await response.json();
 const {Document,Packer,Paragraph,ImageRun}=await import('docx');
 const children=pages.map((page,index)=>new Paragraph({pageBreakBefore:index>0,spacing:{before:0,after:0,line:1},children:[new ImageRun({type:'png',data:Uint8Array.from(atob(page.data),char=>char.charCodeAt(0)),transformation:{width:690,height:Math.round(page.height*690/page.width)},altText:{title,description:`${index+1}-sahifa`,name:`page-${index+1}`}})]}));
 return Packer.toBlob(new Document({creator:'JavaScript Akademiya',title,sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:560,bottom:560,left:560,right:560}}},children}]}));
}
export async function downloadMaterial(id,kind,format){
 const profile=currentUser()||await loadTeacherSession();
 if(profile?.role!=='admin')throw Error('Darslikni yuklab olish uchun ustoz hisobiga kiring.');
 const lesson=lessons.find(item=>item.id===id);if(!lesson||!['lesson','homework','bundle'].includes(kind)||!['pdf','html','docx'].includes(format))throw Error('Hujjat topilmadi.');
 const material=await buildMaterial(lesson,'bundle'),name=`${id}-toliq-toplam.${format}`;
 if(format==='html')save(new Blob([material.html],{type:'text/html;charset=utf-8'}),name);
 if(format==='docx')save(await designedWordDocument(material.html,material.title,id),name);
 if(format==='pdf'){
  const response=await fetch('/api/exports/pdf',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lessonId:id,kind:'bundle',html:material.html})});
  if(!response.ok){const message=await response.json().catch(()=>({}));throw Error(message.error||'PDF yaratilmadi. Qayta urinib ko‘ring.');}save(await response.blob(),name);
 }
}
export function mountMaterialDownloads(target,lesson,kind,notify){
 const toolbar=document.createElement('div');toolbar.className='material-downloads';toolbar.setAttribute('aria-label',kind==='lesson'?'Darsni yuklab olish':'Uy vazifasini yuklab olish');
 if(currentUser()?.role!=='admin'){toolbar.hidden=true;target.append(toolbar);return toolbar;}
 toolbar.innerHTML='<span class="material-bundle-label">Dars + laboratoriya + uy vazifasi</span><label class="material-format-label">Format <select class="material-format-select" aria-label="Darslik fayl formatini tanlang"><option value="pdf">PDF</option><option value="html">HTML</option><option value="docx">Word (DOCX)</option></select></label><button type="button" class="ghost-button material-download">'+downloadIcon+'<span>Yuklab olish</span></button>';
 toolbar.onclick=async event=>{const button=event.target.closest('button');if(!button||button.disabled)return;button.disabled=true;try{notify('Darslik tayyorlanmoqda…');await downloadMaterial(lesson.id,'bundle',toolbar.querySelector('select').value);notify('Darslik yuklandi.');}catch(error){notify(error.message);}finally{button.disabled=false;}};
 target.append(toolbar);return toolbar;
}
