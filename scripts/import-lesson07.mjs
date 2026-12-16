import fs from 'node:fs';
import {chromium} from '@playwright/test';
const source=fs.readFileSync('C:/Users/EldorAlijonov/Downloads/javascript_math_dars_pro_interaktiv_darslik.html','utf8');
const script=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const array=name=>Function('return '+script.match(new RegExp('const '+name+' = (\\[[\\s\\S]*?\\n    \\]);'))[1])();
const tasks=array('tasks16'),quiz=array('quiz20'),methods=array('all36Methods');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page=await browser.newPage();await page.setContent(source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''));
const data=await page.evaluate(()=>{
 const main=document.querySelector('main');
 const hero=main.querySelector('section:not([id])');
 const intro=(hero?.querySelector('p')?.outerHTML||'')+(hero?.querySelector('svg')?.outerHTML||'');
 for(const child of [...main.children])if(!child.id?.startsWith('sec-'))child.remove();
 const sources=main.querySelector('#sec-23');
 sources.querySelector('h2').textContent='Foydalanilgan manbalar';
 for(const heading of sources.querySelectorAll('h3'))if(heading.textContent.includes('pasporti'))heading.parentElement.remove();
 for(const element of main.querySelectorAll('*')){
  for(const attribute of [...element.attributes])if(attribute.name.startsWith('on')){element.setAttribute('data-event-'+attribute.name.slice(2),attribute.value);element.removeAttribute(attribute.name);}
  if(element.matches('input,select')&&!element.hasAttribute('aria-label'))element.setAttribute('aria-label',element.closest('label')?.textContent.trim()||element.id);
 }
 const practice=[19,21].map(i=>main.querySelector('#sec-'+i).outerHTML).join('\n');
 const notes=[22,23].map(i=>main.querySelector('#sec-'+i).outerHTML).join('\n');
 for(const i of [19,20,21,22,23])main.querySelector('#sec-'+i).remove();
 return {intro,theory:main.innerHTML,practice,notes};
});await browser.close();
fs.writeFileSync('src/data/lessons/lesson07-content.json',JSON.stringify({...data,tasks,quiz:quiz.map((q,i)=>({id:`math-${i+1}`,type:q.lvl,question:q.q,options:q.opts,answer:q.ans})),methods},null,2));
let labs=script.slice(script.indexOf('    const mindMapGroups ='),script.indexOf('    const tasks16 ='));
labs+=script.slice(script.indexOf('    const checklistItems ='),script.indexOf('    // INITIALIZE ALL MODULES ON LOAD'));
labs=labs.replaceAll('document.getElementById(', 'byId(').replaceAll('document.querySelectorAll(', 'queryAll(');
labs=labs.replace('onclick="byId(\'bugAns${b.id}\').classList.toggle(\'hidden\')"','data-event-click="toggleBug(${b.id})"');
labs=labs.replace(/on(click|input|change)="([^"]*)"/g,'data-event-$1="$2"');
labs=labs.replace(/      const box = byId\('diceBox'\);[\s\S]*?      box\.classList\.add\('dice-animate'\);/,'');
labs=labs.replace(".style.display = m.args >= 1 ? 'block' : 'none'", ".classList.toggle('hidden',m.args<1)").replace(".style.display = m.args === 2 ? 'block' : 'none'", ".classList.toggle('hidden',m.args!==2)");
labs=labs.replace("let checkedState = new Array(checklistItems.length).fill(false);", "let checkedState = checklistItems.map((_,i)=>(state.labStorage.lesson07Mastery||[]).includes(i));");
labs=labs.replace('type="checkbox" data-event-change="toggleChecklist(${idx})"','type="checkbox" ${checkedState[idx]?\'checked\':\'\'} data-event-change="toggleChecklist(${idx})"');
labs=labs.replace("      byId('headerProgressText').textContent = `${pct}%`;",'').replace("      byId('headerProgressBar').style.width = `${pct}%`;",'      state.labStorage.lesson07Mastery=checkedState.flatMap((v,i)=>v?[i]:[]);persist();');
const names=[...labs.matchAll(/function (\w+)\(/g)].map(x=>x[1]);
fs.writeFileSync('src/components/Lesson07Labs.js',`// Math labs use local state and references scoped to the three lesson panels.\nimport {bindMathPractice} from './Lesson07Practice.js';\nexport function bindLesson07Labs(roots,{state,record,persist,onLearningChange}){\n const byId=id=>roots.map(root=>root.querySelector('#'+CSS.escape(id))).find(Boolean);\n const queryAll=selector=>roots.flatMap(root=>[...root.querySelectorAll(selector)]);\n${labs}\n const practiceActions=bindMathPractice(roots[1],{state,record,persist,onLearningChange});\n const toggleBug=index=>byId('bugAns'+index).classList.toggle('hidden');\n const actions={${names.join(',')},...practiceActions,toggleBug};\n for(const root of roots)for(const type of ['click','input','change'])root.addEventListener(type,event=>{\n  const target=event.target.closest('[data-event-'+type+']');if(!target||!root.contains(target))return;\n  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\\w+)\\((.*)\\)$/)||[];if(!Object.hasOwn(actions,name))return;\n  actions[name](...JSON.parse('['+args.replaceAll("'",'"')+']'));\n });\n buildMindMap();updateLab01();updateLab02(4.7);updateLab04();updateLab05();renderDiceFace(1);renderDiceStats();updateLab07(30);updateLab08();updateLab09(100);updateLab10();updateLab11();updateLab12();updateLab13();initUniversalLab();buildBugs();buildChecklist();\n const percent=Math.round(checkedState.filter(Boolean).length/checklistItems.length*100);byId('checklistPercent').textContent=percent+'%';byId('checklistBar').style.width=percent+'%';\n}\n`);
fs.writeFileSync('scripts/lesson07-tailwind.config.cjs',`module.exports={content:['./src/data/lessons/lesson07-content.json','./src/components/Lesson07Labs.js','./src/components/Lesson07Practice.js'],important:'.lesson07-content',corePlugins:{preflight:false},theme:{extend:{fontFamily:{sans:['var(--font-sans)'],mono:['var(--font-mono)']}}}};`);
console.log({tasks:tasks.length,quiz:quiz.length,methods:methods.length,labFunctions:names.length});
