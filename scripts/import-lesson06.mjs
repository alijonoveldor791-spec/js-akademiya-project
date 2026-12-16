import fs from 'node:fs';
import {chromium} from '@playwright/test';
const source=fs.readFileSync('C:/Users/EldorAlijonov/Downloads/kiritilgan_matnni_songa_aylantirish_dars_pro.html','utf8');
const script=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const array=name=>Function('return '+script.match(new RegExp('const '+name+' = (\\[[\\s\\S]*?\\n    \\]);'))[1])();
const tasks=array('practiceTasks'),quiz=array('finalQuizData');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page=await browser.newPage();
await page.setContent(source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''));
const data=await page.evaluate(()=>{
 const main=document.querySelector('main');
 for(const element of main.querySelectorAll('*')){
  for(const attribute of [...element.attributes])if(attribute.name.startsWith('on')){element.setAttribute('data-event-'+attribute.name.slice(2),attribute.value);element.removeAttribute(attribute.name);}
  if(element.matches('input,select,textarea')&&!element.hasAttribute('aria-label'))element.setAttribute('aria-label',element.closest('label')?.textContent.trim()||element.id);
 }
 const practice=main.querySelector('#sec-16').outerHTML;
 const notes=[18,20,21,22].map(i=>main.querySelector('#sec-'+i).outerHTML).join('\n');
 for(const id of [16,17,18,20,21,22])main.querySelector('#sec-'+id).remove();
 return {theory:main.innerHTML,practice,notes};
});
await browser.close();
fs.writeFileSync('src/data/lessons/lesson06-content.json',JSON.stringify({...data,tasks,quiz:quiz.map((q,i)=>({id:`conversion-${i+1}`,type:q.level,question:q.q,options:q.opts,answer:q.ans,explanation:q.exp}))},null,2));
let labs=script.slice(script.indexOf("    let sec1Mode ="),script.indexOf('    const practiceTasks ='));
labs+=script.slice(script.indexOf('    function checkSmartMarket()'),script.indexOf('    // INIT ALL ON LOAD'));
labs=labs.replaceAll('document.getElementById(', 'byId(').replaceAll('document.querySelectorAll(', 'queryAll(');
labs=labs.replace('onclick="byId(\'errFix-${err.num}\').classList.toggle(\'hidden\')"','data-event-click="toggleErrorSolution(${err.num})"');
labs=labs.replace(/on(click|input|change)="([^"]*)"/g,'data-event-$1="$2"');
// User-provided strings are output as text even in the operator table.
labs=labs.replace('${formatted}</td>','${escapeHTML(formatted)}</td>');
labs=labs.replace('"${raw}"','${JSON.stringify(raw)}').replace('Number("${rawA}")','Number(${JSON.stringify(rawA)})').replace('Number("${rawB}")','Number(${JSON.stringify(rawB)})');
labs=labs.replace('class="mastery-chk w-4','${(state.labStorage.lesson06Mastery||[]).includes(idx)?\'checked\':\'\'} class="mastery-chk w-4');
labs=labs.replace("byId('masteryBarFill').style.width = pct + '%';", "byId('masteryBarFill').style.width = pct + '%';\n      state.labStorage.lesson06Mastery=[...chks].flatMap((c,i)=>c.checked?[i]:[]);persist();");
const names=[...labs.matchAll(/function (\w+)\(/g)].map(x=>x[1]);
fs.writeFileSync('src/components/Lesson06Labs.js',`// Scoped conversion laboratories adapted from the supplied lesson.\nimport {escapeHTML} from './lessonText.js';\nimport {bindConversionPractice} from './Lesson06Practice.js';\nexport function bindLesson06Labs(roots,{state,record,persist,onLearningChange,notify}){\n const byId=id=>roots.map(root=>root.querySelector('#'+CSS.escape(id))).find(Boolean);\n const queryAll=selector=>roots.flatMap(root=>[...root.querySelectorAll(selector)]);\n${labs}\n const practiceActions=bindConversionPractice(roots[1],{state,record,persist,onLearningChange});\n const toggleErrorSolution=index=>byId('errFix-'+index).classList.toggle('hidden');\n const copyCode=async button=>{try{await navigator.clipboard.writeText(button.closest('.code-box').querySelector('pre').textContent);notify('Kod nusxalandi');}catch{notify('Kodni belgilab, Ctrl+C yordamida nusxalang.');}};\n const actions={${names.join(',')},...practiceActions,toggleErrorSolution,copyCode};\n for(const root of roots)for(const type of ['click','input','change'])root.addEventListener(type,event=>{\n  const target=event.target.closest('[data-event-'+type+']');if(!target||!root.contains(target))return;\n  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\\w+)\\((.*)\\)$/)||[];\n  if(!Object.hasOwn(actions,name))return;\n  const values=args==='this'?[target]:JSON.parse('['+args.replaceAll("'",'"')+']');\n  actions[name](...values);\n });\n for(const initialize of [updateSec1Sim,updateLab1,updateRadixLab,updateFuelCalc,updateLab2,updateSec10Inspector,updateLab4,updateLab5,initErrorsLab,updateSmartCalc,initMastery,updateMasteryProgress])initialize();\n renderGlossary(glossaryData);\n}\n`);
fs.writeFileSync('scripts/lesson06-tailwind.config.cjs',`module.exports={content:['./src/data/lessons/lesson06-content.json','./src/components/Lesson06Labs.js','./src/components/Lesson06Practice.js'],important:'.lesson06-content',corePlugins:{preflight:false},theme:{extend:{fontFamily:{sans:['var(--font-sans)'],mono:['var(--font-mono)']},colors:{canvas:'var(--bg)',surface:'var(--panel)',surfaceAlt:'var(--panel2)',borderLine:'var(--border)'}}}};`);
console.log({tasks:tasks.length,quiz:quiz.length,labFunctions:names.length});
