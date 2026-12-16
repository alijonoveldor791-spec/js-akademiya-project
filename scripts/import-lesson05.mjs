import fs from 'node:fs';
import {chromium} from '@playwright/test';
const source=fs.readFileSync('C:/Users/EldorAlijonov/Downloads/mavzu_arifmetik_operatorlar.html','utf8');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page=await browser.newPage();
await page.setContent(source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''));
const data=await page.evaluate(()=>{
 const main=document.querySelector('main');
 const task=main.querySelector('#toggleAliBtn').parentElement.querySelector('p').textContent.trim();
 main.querySelector('#section-14').remove();
 for(const element of main.querySelectorAll('*')){
  for(const attribute of [...element.attributes])if(attribute.name.startsWith('on')){
   element.setAttribute('data-event-'+attribute.name.slice(2),attribute.value);element.removeAttribute(attribute.name);
  }
  if(element.matches('input,select')&&!element.getAttribute('aria-label'))element.setAttribute('aria-label',element.closest('label')?.textContent.trim()||element.id);
  if(element.matches('tr[data-event-click]')){element.setAttribute('role','button');element.tabIndex=0;}
 }
 return {theory:main.innerHTML,sourceTask:task};
});
await browser.close();
const script=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const quiz=Function('return '+script.match(/const quizQuestions = (\[[\s\S]*?\n    \]);/)[1])();
fs.writeFileSync('src/data/lessons/lesson05-content.json',JSON.stringify({...data,quiz:quiz.map((q,i)=>({id:`arithmetic-${i+1}`,type:'Arifmetik operatorlar',question:q.q,options:q.options,answer:q.answer,explanation:q.exp}))},null,2));
let labs=script.slice(script.indexOf('    // Helper for simple code run buttons'),script.indexOf('    // 10. SECTION 14: INTERACTIVE QUIZ'));
labs=labs.replaceAll('document.getElementById(', 'byId(').replaceAll('document.querySelectorAll(', 'container.querySelectorAll(');
labs=labs.replace(/onclick="([^"]*)"/g,'data-event-click="$1"');
labs=labs.replaceAll('blur-sm','opacity-0');
labs=labs.replace("      el.style.transform = 'scale(1.12)';",'').replace("      setTimeout(() => (el.style.transform = 'scale(1)'), 130);",'');
const names=[...labs.matchAll(/function (\w+)\(/g)].map(match=>match[1]);
fs.writeFileSync('src/components/Lesson05Labs.js',`// Local state and delegated events adapted from the supplied arithmetic lesson.\nimport {bindArithmeticExtensions} from './Lesson05Extensions.js';\nexport function bindLesson05Labs(container){\n const byId=id=>container.querySelector('#'+id);\n${labs}\n const {updateBoxesLab,updateEvenOdd,updateGeometryCalc}=bindArithmeticExtensions(container);\n const actions={${names.join(',')},updateBoxesLab,updateEvenOdd,updateGeometryCalc};\n for(const type of ['click','input','change'])container.addEventListener(type,event=>{\n  const target=event.target.closest('[data-event-'+type+']');\n  if(!target||!container.contains(target))return;\n  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\\w+)\\((.*)\\)$/)||[];\n  if(!Object.hasOwn(actions,name))return;\n  const values=JSON.parse('['+args.replaceAll("'",'"')+']');\n  actions[name](...values);\n });\n container.addEventListener('keydown',event=>{if(event.target.matches('tr[data-event-click]')&&['Enter',' '].includes(event.key)){event.preventDefault();event.target.click();}});\n for(const initialize of [updateOperatorSimulator,updateCart,updateConcatSandbox,updateHpSimulator,updateMatrixGrid,updateSalaryCalc,updateAverageGrade,updateBoxesLab,updateEvenOdd,updateGeometryCalc,renderPrefixPostfix,renderStep,buildCoercionTable])initialize();\n}\n`);
fs.writeFileSync('scripts/lesson05-tailwind.config.cjs',`module.exports={content:['./src/data/lessons/lesson05-content.json','./src/components/Lesson05Labs.js','./src/components/Lesson05Extensions.js'],important:'.lesson05-content',corePlugins:{preflight:false},theme:{extend:{fontFamily:{sans:['var(--font-sans)'],mono:['var(--font-mono)']},colors:{canvas:'var(--bg)',card:'var(--panel)',cardHover:'var(--panel2)',borderSubtle:'var(--border)',accentBlue:'#3b82f6',accentGreen:'#22c55e',accentOrange:'#f59e0b',accentPurple:'#a855f7'}}}};`);
console.log({quiz:quiz.length,labFunctions:names.length,task:data.sourceTask});
