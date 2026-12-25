import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { conditionalExercises, conditionalGroups, validConditionalInput } from '../src/data/exercises/conditionals.js';
import { equalResult, validateInput } from '../src/services/exerciseChecker.js';

test('IF01–IF30 reference solutions satisfy all specified examples and domains',()=>{
 assert.equal(conditionalExercises.length,30);
 for(const [index,exercise] of conditionalExercises.entries()){
  assert.equal(exercise.id,`IF${String(index+1).padStart(2,'0')}`);
  for(const example of exercise.tests){
   assert.ok(validateInput(example.args,exercise.inputs),exercise.id);
   assert.ok(validConditionalInput(exercise.id,example.args),exercise.id);
   const actual=vm.runInNewContext(`${exercise.solution}\nsolve(...args)`,{args:example.args},{timeout:1000});
   assert.ok(equalResult(actual,example.expected),`${exercise.id}: ${JSON.stringify(example.args)} → ${JSON.stringify(actual)}`);
  }
 }
});
test('conditional geometric and equality constraints reject invalid custom inputs',()=>{
 for(const [id,args] of [['IF07',[2,2]],['IF18',[1,2,3]],['IF18',[1,1,1]],['IF19',[1,1,2,2]],['IF22',[0,2]],['IF23',[0,0,1,1,2,2]],['IF23',[0,0,0,0,1,1]]]){
  assert.equal(validConditionalInput(id,args),false,`${id}: ${args}`);
 }
});

test('seven IF groups cover original IDs once and their distinct introductory examples run',()=>{
 assert.deepEqual(conditionalGroups.map(g=>[g.first,g.last]),[[1,3],[4,5],[6,11],[12,19],[20,23],[24,27],[28,30]]);
 const ids=[];
 for(const group of conditionalGroups){
  assert.ok(group.intro&&group.example&&group.code);
  const messages=[];
  vm.runInNewContext(group.code,{console:{log:value=>messages.push(value)}},{timeout:1000});
  assert.equal(messages.length,1);
  for(let n=group.first;n<=group.last;n++)ids.push(`IF${String(n).padStart(2,'0')}`);
 }
 assert.deepEqual(ids,conditionalExercises.map(exercise=>exercise.id));
 for(const exercise of conditionalExercises){
  assert.equal(exercise.hints.length,2,exercise.id);
  assert.ok(exercise.hints.every(hint=>hint.length>20));
  assert.ok(exercise.statement&&exercise.tests.length>=3);
  assert.equal(exercise.outputNames.length,Array.isArray(exercise.tests[0].expected)?exercise.tests[0].expected.length:1);
  vm.runInNewContext(`${exercise.starter}\nsolve(...args)`,{args:exercise.tests[0].args},{timeout:1000});
 }
});

test('IF starters accept simple variable assignments without writing function or array syntax',()=>{
 const cases=[
  ['IF01','natija = n; if (n > 0) natija = n + 1;'],
  ['IF05','musbatlarSoni = 0; manfiylarSoni = 0; if (a > 0) musbatlarSoni++; else if (a < 0) manfiylarSoni++; if (b > 0) musbatlarSoni++; else if (b < 0) manfiylarSoni++; if (c > 0) musbatlarSoni++; else if (c < 0) manfiylarSoni++;'],
  ['IF25','if (x < -2 || x > 2) natija = 2 * x; else natija = -3 * x;'],
  ['IF27','if (x < 0) natija = 0; else if (Math.floor(x) % 2 === 0) natija = 1; else natija = -1;']
 ];
 for(const [id,body] of cases){
  assert.doesNotMatch(body,/function|\[|\]/);
  const exercise=conditionalExercises.find(exercise=>exercise.id===id);
  const source=exercise.starter.replace(/  \/\/ Shu yerda[^\n]*\n/,`  ${body}\n`);
  for(const example of exercise.tests){
   const actual=vm.runInNewContext(`${source}\nsolve(...args)`,{args:example.args},{timeout:1000});
   assert.ok(equalResult(actual,example.expected),`${id}: ${example.args}`);
  }
 }
});

test('IF25–IF28 retain explicit endpoint regression cases',()=>{
 const required={
  IF25:[[[-2],6],[[2],-6],[[0],0],[[-3],-6],[[3],6]],
  IF26:[[[0],0],[[2],4],[[-3],3],[[1.5],2.25]],
  IF27:[[[-0.5],0],[[0],1],[[0.999],1],[[1],-1],[[1.999],-1],[[2],1],[[2.999],1],[[3],-1],[[3.999],-1],[[4],1],[[5],-1]],
  IF28:[[[1900],365],[[2000],366]]
 };
 for(const [id,cases] of Object.entries(required)){
  const exercise=conditionalExercises.find(exercise=>exercise.id===id);
  for(const [args,expected] of cases){
   assert.ok(exercise.tests.some(test=>JSON.stringify(test.args)===JSON.stringify(args)&&equalResult(test.expected,expected)),`${id}: required ${args}`);
   const actual=vm.runInNewContext(`${exercise.solution}\nsolve(...args)`,{args},{timeout:1000});
   assert.ok(equalResult(actual,expected),`${id}: ${args}`);
  }
 }
});
