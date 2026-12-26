import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {lesson12} from '../src/data/lessons/lesson12.js';
import {lessons} from '../src/data/curriculum.js';
import {renderConditionalLesson} from '../src/components/ConditionalLesson.js';

const blocks=lesson12.reading.filter(block=>block.type==='code');
function run(code,answer='1'){
 const output=[];
 vm.runInNewContext(code,{console:{log:(...args)=>output.push(args.join(' '))},prompt:()=>answer},{timeout:1000});
 return output;
}
const replace=(code,name,value)=>code.replace(new RegExp(`const ${name} = [^;]+;`),`const ${name} = ${JSON.stringify(value)};`);

test('all five supplied switch examples execute with the stated results',()=>{
 assert.equal(blocks.length,5);
 const expected=[['Pul yechish'],['Pul yechish'],['Pul yechish','Telefonga to‘lov'],['Dam olamiz'],['Topilmadi']];
 blocks.forEach((block,i)=>assert.deepEqual(run(block.text),expected[i]));
 assert.equal(lesson12.code,blocks[1].text);
 assert.ok(lesson12.lineExplanations.every(line=>line.explanation));
});

test('switch uses exact cases, default and strict text-versus-number equality',()=>{
 for(const [tanlov,expected] of [[1,'Balansingiz'],[2,'Pul yechish'],[3,'Telefonga to‘lov'],[9,'Bunday bo‘lim yo‘q'],['1','Bunday bo‘lim yo‘q'],[0,'Bunday bo‘lim yo‘q']]){
  assert.deepEqual(run(replace(lesson12.code,'tanlov',tanlov)),[expected]);
 }
 for(const kun of ['shanba','yakshanba'])assert.deepEqual(run(replace(blocks[3].text,'kun',kun)),['Dam olamiz']);
 for(const kun of ['dushanba','juma','boshqa'])assert.deepEqual(run(replace(blocks[3].text,'kun',kun)),['O‘qiymiz']);
});

test('missing break falls through and Number fixes the documented prompt trap',()=>{
 assert.deepEqual(run(replace(blocks[2].text,'tanlov',1)),['Balansingiz','Pul yechish','Telefonga to‘lov']);
 assert.deepEqual(run(blocks[2].text),['Pul yechish','Telefonga to‘lov']);
 assert.deepEqual(run(replace(blocks[2].text,'tanlov',3)),['Telefonga to‘lov']);
 assert.deepEqual(run(replace(blocks[2].text,'tanlov',9)),[]);
 for(const answer of ['1','2','',null])assert.deepEqual(run(blocks[4].text,answer),['Topilmadi']);
 const corrected=blocks[4].text.replace('const javob = prompt("1 yoki 2 ni yozing:");','const javob = Number(prompt("1 yoki 2 ni yozing:"));');
 assert.deepEqual(run(corrected,'1'),['Choy']);
 for(const answer of ['2','',null,'choy'])assert.deepEqual(run(corrected,answer),['Topilmadi']);
});

test('switch lecture uses shared copyable code, semantic headings and a flowchart without shop code',()=>{
 const container={innerHTML:''};
 renderConditionalLesson(container,lesson12.reading,'switch operatori');
 assert.match(container.innerHTML,/<h2>switch operatori<\/h2>/);
 assert.match(container.innerHTML,/<h3>Endi switch<\/h3>/);
 assert.match(container.innerHTML,/switch operatori blok-sxemasi/);
 assert.equal((container.innerHTML.match(/class="copy-reading-code"/g)||[]).length,5);
 assert.doesNotMatch(container.innerHTML,/=== KOD|magazinNomi|mahsulotNomi/);
 const lesson=lessons.find(item=>item.id==='lesson-12');
 assert.equal(lesson.displayNumber,11);
 assert.equal(lesson.schemaVersion,2);
 assert.equal(lesson.quiz.length,5);
 assert.equal(lesson.practices.length,3);
});
