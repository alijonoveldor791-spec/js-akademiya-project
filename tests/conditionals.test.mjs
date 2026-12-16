import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { conditionalExercises, validConditionalInput } from '../src/data/exercises/conditionals.js';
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
