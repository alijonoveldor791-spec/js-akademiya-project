import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {lesson11} from '../src/data/lessons/lesson11.js';
import {renderConditionalLesson} from '../src/components/ConditionalLesson.js';
const step=fs.readFileSync(new URL('../public/projects/magazin/steps/lesson-11.js',import.meta.url),'utf8').trimEnd();
function run(code,answer='85'){const output=[];let promptIndex=0;vm.runInNewContext(code,{console:{log:(...args)=>output.push(args.join(' '))},prompt:()=>Array.isArray(answer)?answer[promptIndex++]:answer},{timeout:1000});return output;}
function change(code,values){for(const [name,value] of Object.entries(values))code=code.replace(new RegExp(`const ${name} = [^;]+;`),`const ${name} = ${JSON.stringify(value)};`);return code;}

test('magazin CRM practice keeps the Noutbuk checkout, discounted debt and status labels',()=>{
 assert.match(step,/const mahsulotNomi = "Noutbuk";/);
 assert.doesNotMatch(step,/Daftar/);
 assert.equal(lesson11.code,lesson11.reading.filter(block=>block.type==='code')[1].text);
 assert.equal(lesson11.lineExplanations.length,lesson11.code.split('\n').length);
 assert.ok(lesson11.lineExplanations.every(line=>line.explanation));
 const normal=run(step,['Aziza','2','5000000']);
 for(const value of ['Savat summasi: 9000002','Chegirma: 900000','Yetkazish: 0','To‘lov: 8100002','Qarz: 3100002','Omborda: Bor 8','To‘lov holati: Qarz bor'])assert.ok(normal.includes(value));
 assert.ok(normal.includes('Buyurtma qabul qilinmadi: miqdor, ombor yoki to‘lovni tekshiring'));
 for(const [values,accepted] of [
  [{miqdor:0},false],
  [{miqdor:11},false],
  [{tolangan:8100002},true],
  [{tolangan:8100001},false],
  ...['-1','2.5','salom'].map(miqdor=>[{miqdor},false])
 ]){const logs=run(change(step,values),['Aziza','2','5000000']);assert.equal(logs.includes('Buyurtma qabul qilindi'),accepted,JSON.stringify(values));}
 for(const [sum,discount,delivery] of [[99999,0,15000],[100000,10000,15000],[199999,20000,15000],[200000,20000,0]]){
  const code=change(step,{narx:sum,miqdor:1,tolangan:300000});
  const output=run(code);assert.ok(output.includes(`Chegirma: ${discount}`));assert.ok(output.includes(`Yetkazish: ${delivery}`));assert.ok(output.includes('Buyurtma qabul qilindi'));
 }
});

test('all lesson 11 examples and five task solutions run, including boundary cases',()=>{
 const blocks=lesson11.reading.filter(block=>block.type==='code');
 assert.equal(blocks.length,11);
 const expected=[['Velosiped'],['Velosiped'],null,['Kutib turing'],['Kiring'],['Toq'],['180'],['Bepul'],['O‘tdingiz'],null,['O‘tmadi','Natija: O‘tdi']];
 for(const [i,block] of blocks.entries()){
  if(i===2)assert.throws(()=>run(block.text),{name:'ReferenceError'});
  else if(i===9)assert.throws(()=>run(block.text),{name:'SyntaxError'});
  else assert.deepEqual(run(block.text),expected[i],`lecture code ${i+1}`);
 }
 assert.deepEqual(run(blocks[8].text,'40'),['Yana bir urinib ko‘ring']);
 for(const count of [499,500,501])assert.deepEqual(run(change(lesson11.code,{sozlarSoni:count})),[count>=500?'Velosiped':'Kitob']);
 const cases=[
  ['omborSoni',[[0,'Tugagan'],[1,'Bor'],[10,'Bor']]],
  ['summa',[[99999,'Chegirmasiz'],[100000,'10% chegirma'],[100001,'10% chegirma']]],
  ['pul',[[40001,'Tekshiring'],[40002,'Buyurtma mumkin'],[40003,'Buyurtma mumkin']]],
  ['summa',[[199999,'15000 so‘m'],[200000,'Bepul'],[200001,'Bepul']]],
  ['miqdor',[[0,'Tekshiring'],[-1,'Tekshiring'],[2.5,'Tekshiring'],[10,'Yetarli'],[11,'Tekshiring']]]
 ];
 for(const [i,task] of [...lesson11.practices,...lesson11.homeworkTasks].entries()){
  assert.ok(task.given&&task.output);const [variable,examples]=cases[i];
  for(const [value,expected] of examples)assert.deepEqual(run(change(task.solution,{[variable]:value})),[expected]);
 }
 assert.deepEqual(run(change(lesson11.practices[2].solution,{omborSoni:0})),['Tekshiring']);
 assert.equal(lesson11.quiz.length,5);
});

test('ternary lecture renders supplied headings, hidden answers and a flowchart; project remains separate',()=>{
 const container={innerHTML:''};renderConditionalLesson(container,lesson11.reading,lesson11.title);
 assert.match(container.innerHTML,/<h2>JavaScriptda Ternary operator<\/h2>/);
 assert.match(container.innerHTML,/<h3>7-qadam\. Foydalanuvchidan so‘raymiz<\/h3>/);
 assert.match(container.innerHTML,/<details><summary>Javoblar<\/summary>/);
 assert.match(container.innerHTML,/Ternary operator blok-sxemasi/);
 assert.match(container.innerHTML,/Bu kodni brauzer Console’ida yoki VS Code’da bajaring\./);
 assert.doesNotMatch(container.innerHTML,/Magazinga qo‘shamiz|magazinNomi|=== KOD|bosilganda ochilsin/);
 assert.doesNotMatch(container.innerHTML,/undefined/);
 const practice={innerHTML:''};renderConditionalLesson(practice,lesson11.projectReading,'CRM loyihasi');
 assert.match(practice.innerHTML,/Magazinga qo‘shamiz/);
 assert.match(practice.innerHTML,/magazinNomi/);
});
