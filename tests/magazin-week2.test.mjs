import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { magazinStages05to07 as stages } from '../src/data/magazinStages05to07.js';

const source = id => fs.readFileSync(new URL(`../public/projects/magazin/steps/${id}.js`, import.meta.url), 'utf8').trimEnd();
function run(code, inputs = ['Aziza', '2', '5000000'], random = 0.5) {
 const output = [], prompts = [];
 const math = Object.create(Math);
 math.random = () => random;
 vm.runInNewContext(code, {
  console: { log: (...args) => output.push(args.map(String).join(' ')) },
  prompt: question => { prompts.push(question); return inputs[prompts.length - 1]; },
  Math: math
 }, { timeout: 1000 });
 return { output, prompts };
}
const has = (result, line) => assert.ok(result.output.includes(line), `${line}\n${result.output.join('\n')}`);

test('week two scripts match all displayed receipt values and ask each input once', () => {
 for (const [id, stage] of Object.entries(stages)) {
  const result = run(source(id));
  assert.deepEqual(result.output, stage.expected, id);
  assert.equal(result.prompts.length, id === 'lesson-05' ? 1 : 3);
  assert.ok(stage.changedLines.every(line => line >= 1 && line <= source(id).split('\n').length));
 }
});

test('week two continues lesson 04 data, removes unused type checks and introduces only permitted syntax', () => {
 const before = source('lesson-04').split('\n');
 const code05 = source('lesson-05');
 assert.equal(code05.split('\n').slice(0, 7).join('\n'), before.slice(0, 7).join('\n'));
 assert.match(code05, /const omborSoni = 10;/);
 for (const id of Object.keys(stages)) {
  const code = source(id);
  assert.doesNotMatch(code, /\b(?:if|else|for|while|function|switch|document|JSON|fetch|typeof)\b|=>|`|[{}\[\]]/);
  assert.doesNotMatch(code, /\b(?:mavjud|chegirmaKodi|yetkazishManzili)\b/);
  assert.match(code, /const mahsulotNomi = "Noutbuk";/);
  assert.match(code, /const narx = 4500000\.5;/);
  const declarations = [...code.matchAll(/\b(?:const|let)\s+(\w+)\s*=/g)].map(match => match[1]);
  assert.equal(declarations.length, new Set(declarations).size, id + ' duplicate declaration');
  for (const name of declarations) assert.ok([...code.matchAll(new RegExp(`\\b${name}\\b`, 'g'))].length >= 2, id + ' unused ' + name);
 }
 assert.equal(source('lesson-06'), code05.replace('const miqdor = 2;', stages['lesson-06'].guidedSteps[0].code).replace('const tolangan = 5000000;', stages['lesson-06'].guidedSteps[1].code));
 const expected07 = source('lesson-06')
  .replace('const savatSummasi = narx * miqdor;', stages['lesson-07'].guidedSteps.slice(0, 3).map(step => step.code).join('\n'))
  .replace('console.log("Mahsulot:", mahsulotNomi);', 'console.log("Buyurtma raqami:", buyurtmaRaqami);\nconsole.log("Mahsulot:", mahsulotNomi);')
  .replace('console.log("Savat summasi:", savatSummasi);', 'console.log("Bir dona narxi:", yaxlitNarx);\nconsole.log("Savat summasi:", savatSummasi);');
 assert.equal(source('lesson-07'), expected07);
});

test('Number conversion experiments preserve the documented NaN, Cancel and empty-input behavior', () => {
 const code = source('lesson-06');
 let result = run(code, ['Aziza', '2', 'pul']);
 has(result, 'To‘langan pul: NaN'); has(result, 'Qarz: NaN');
 result = run(code, ['Aziza', '2', null]);
 has(result, 'To‘langan pul: 0'); has(result, 'Qarz: 9000001');
 result = run(code, ['Aziza', null, '5000000']);
 has(result, 'Miqdor: 0'); has(result, 'Savat summasi: 0'); has(result, 'Qarz: -5000000'); has(result, 'Ombordagi qoldiq: 10');
 result = run(code, ['Aziza', 'ikki', '5000000']);
 for (const label of ['Miqdor', 'Savat summasi', 'Qarz', 'Ombordagi qoldiq']) has(result, label + ': NaN');
 has(run(code, ['Aziza', '2', '']), 'To‘langan pul: 0');
 has(run(code, ['Aziza', '2', '5 000 000']), 'To‘langan pul: NaN');
});

test('Math rounds each unit before multiplication and produces four-digit numbers at both random boundaries', () => {
 const code = source('lesson-07');
 for (const [random, expected] of [[0, 1000], [0.5, 5500], [0.9999999999999999, 9999]]) {
  const result = run(code, undefined, random);
  has(result, 'Buyurtma raqami: ' + expected);
  has(result, 'Bir dona narxi: 4500001'); has(result, 'Savat summasi: 9000002'); has(result, 'Qarz: 4000002');
 }
});

test('all week two small examples execute exactly as explained', () => {
 for (const stage of Object.values(stages)) assert.equal(run(stage.example).output.join('\n'), stage.exampleResult);
});

test('week two exercises and homework produce the promised sums and balances', () => {
 has(run(source('lesson-05').replace('const tolangan = 5000000;', 'const tolangan = 6000000;')), 'Qarz: 3000001');
 let result = run(source('lesson-05').replace('const miqdor = 2;', 'const miqdor = 3;'));
 has(result, 'Savat summasi: 13500001.5'); has(result, 'Qarz: 8500001.5'); has(result, 'Ombordagi qoldiq: 7');
 result = run(source('lesson-06'), ['Aziza', '3', '6000000']);
 has(result, 'Savat summasi: 13500001.5'); has(result, 'Qarz: 7500001.5');
 has(run(source('lesson-06'), ['Aziza', '2', '9000001']), 'Qarz: 0');
 has(run(source('lesson-06'), ['Aziza', '2', 'qarz']), 'Qarz: NaN');
 result = run(source('lesson-07').replace('const narx = 4500000.5;', 'const narx = 4500000.4;'));
 has(result, 'Bir dona narxi: 4500000'); has(result, 'Savat summasi: 9000000'); has(result, 'Qarz: 4000000');
 result = run(source('lesson-07'), ['Aziza', '3', '10000000']);
 has(result, 'Savat summasi: 13500003'); has(result, 'Qarz: 3500003'); has(result, 'Ombordagi qoldiq: 7');
});
