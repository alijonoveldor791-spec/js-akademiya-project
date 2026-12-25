import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {lesson11} from '../src/data/lessons/lesson11.js';
import {renderConditionalLesson} from '../src/components/ConditionalLesson.js';
const step=fs.readFileSync(new URL('../public/projects/magazin/steps/lesson-11.js',import.meta.url),'utf8').trimEnd();
function run(code){const output=[];vm.runInNewContext(code,{console:{log:(...args)=>output.push(args.join(' '))}},{timeout:1000});return output;}
function change(code,values){for(const [name,value] of Object.entries(values))code=code.replace(new RegExp(`const ${name} = [^;]+;`),`const ${name} = ${JSON.stringify(value)};`);return code;}

test('magazin step preserves checkout, labels, discount and delivery boundaries',()=>{
 assert.equal(lesson11.code,step);
 assert.equal(lesson11.lineExplanations.length,step.split('\n').length);
 assert.ok(lesson11.lineExplanations.every(line=>line.explanation));
 assert.ok(run(step).includes('Daftar — Bor'));
 assert.ok(run(step).includes('To‘lov: 40002'));
 assert.ok(run(step).includes('Buyurtma qabul qilindi'));
 for(const [values,label,accepted] of [
  [{omborSoni:0},'Tugagan',false],
  [{omborSoni:1},'Bor',false],
  [{xaridorPuli:40002},'Bor',true],
  [{xaridorPuli:40001},'Bor',false],
  ...['0','-1','2.5','salom'].map(kiritilganMiqdor=>[{kiritilganMiqdor},'Bor',false])
 ]){const logs=run(change(step,values));assert.ok(logs.includes(`Daftar — ${label}`));assert.equal(logs.includes('Buyurtma qabul qilindi'),accepted,JSON.stringify(values));}
 for(const [sum,discount,delivery] of [[99999,0,15000],[100000,10000,15000],[199999,19999.9,15000],[200000,20000,0]]){
  const code=change(step,{narx:sum,kiritilganMiqdor:'1',xaridorPuli:300000});
  const output=run(code);assert.ok(output.includes(`Chegirma: ${discount}`));assert.ok(output.includes(`Yetkazish: ${delivery}`));assert.ok(output.includes('Buyurtma qabul qilindi'));
 }
});

test('all lesson 11 examples and five task solutions run, including boundary cases',()=>{
 for(const block of lesson11.reading.filter(block=>block.type==='code'))assert.ok(run(block.text).length);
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

test('magazin reading renders headings and code without missing values',()=>{
 const container={innerHTML:''};renderConditionalLesson(container,lesson11.reading,lesson11.title);
 assert.match(container.innerHTML,/Magazinga qo‘shamiz/);
 assert.match(container.innerHTML,/Keyingi darsda nima qo‘shamiz/);
 assert.doesNotMatch(container.innerHTML,/undefined/);
});
