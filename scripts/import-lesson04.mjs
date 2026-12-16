import fs from 'node:fs';
import { chromium } from '@playwright/test';
const source = fs.readFileSync('C:/Users/EldorAlijonov/Downloads/mavzu_ma_lumot_turlari_data_types.html','utf8');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page=await browser.newPage();
await page.setContent(source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''));
const content=await page.evaluate(()=>{
 const main=document.querySelector('main');
 const tasks=[...main.querySelectorAll('#tasksList label')].map(el=>({level:el.querySelector('div > div').textContent,task:el.querySelector('div > div:last-child').textContent}));
 const extra=[];
 for(const strong of main.querySelectorAll('strong'))if(/^(Endi o‘zing mustaqil bajar:|Senga mustaqil topshiriq:|Mustaqil mashq:)/.test(strong.textContent)){
  const block=strong.parentElement;extra.push({level:strong.closest('section').querySelector('h2').textContent.trim(),task:block.textContent.trim()});block.remove();
 }
 const shopTask=main.querySelector('#aqlli-dokon > p:last-child');
 if(shopTask){extra.push({level:'Aqlli Do‘kon',task:shopTask.textContent.trim()});shopTask.remove();}
 const notes=['qisqa-qollanma','yakunlash'].map(id=>main.querySelector('#'+id).outerHTML).join('\n');
 for(const id of ['topshiriqlar','yakuniy-nazorat','qisqa-qollanma','yakunlash'])main.querySelector('#'+id).remove();
 return {theory:main.innerHTML,notes,tasks:[...tasks,...extra]};
});
await browser.close();
const script=source.match(/<script>\s*document.addEventListener\('DOMContentLoaded', \(\) => \{([\s\S]*)\}\);\s*<\/script>/)[1];
const quiz=Function('return '+script.match(/const quizQuestions = (\[[\s\S]*?\n      \]);/)[1])();
fs.writeFileSync('src/data/lessons/lesson04-content.json',JSON.stringify({...content,quiz:quiz.map((q,i)=>({id:`types-${i+1}`,type:'Ma’lumot turlari',question:q.q,options:q.options,answer:q.correct,explanation:q.explanation}))},null,2));
// Keep the original lab behavior, but scope every lookup to this lesson instance.
let labs=script.slice(script.indexOf('      // 2. LAB 1:'),script.indexOf('      const taskCheckboxes'));
if(!labs.includes('updateSmartShop'))throw new Error('Lab extraction incomplete');
labs=labs.replaceAll('document.getElementById(', 'byId(').replaceAll('document.querySelectorAll(', 'container.querySelectorAll(').replaceAll('document.querySelector(', 'container.querySelector(');
labs=labs.replace('${mahsulot}</span>','${escapeHTML(mahsulot)}</span>');
fs.writeFileSync('src/components/Lesson04Labs.js',`// Adapted from the supplied data types lesson; no global document listeners.\nimport {escapeHTML} from './lessonText.js';\nexport function bindDataTypeLabs(container){\n const byId=id=>container.querySelector('#'+id);\n${labs}\n}\n`);
fs.writeFileSync('scripts/lesson04-tailwind.config.cjs',`module.exports={content:['./src/data/lessons/lesson04-content.json','./src/components/Lesson04Labs.js'],important:'.lesson04-content',corePlugins:{preflight:false},theme:{extend:{fontFamily:{sans:['var(--font-sans)'],mono:['var(--font-mono)']}}}};`);
fs.writeFileSync('scripts/lesson04-tailwind.input.css','@tailwind utilities;');
console.log({tasks:content.tasks.length,quiz:quiz.length,labBytes:labs.length});
