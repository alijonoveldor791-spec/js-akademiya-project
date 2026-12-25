import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { magazinStages } from '../src/data/magazin.js';

const source = id => fs.readFileSync(new URL(`../public/projects/magazin/steps/${id}.js`, import.meta.url), 'utf8').trimEnd();
function run(code, name = 'Aziza') {
 const output = [], prompts = [];
 const context = {
  console: { log: (...args) => output.push(args.map(String).join(' ')) },
  prompt: question => { prompts.push(question); return name; },
 };
 vm.runInNewContext(code, context, { timeout: 1000 });
 return { output, prompts };
}

test('magazin 01–04 scripts execute and match every displayed expected line', () => {
 for (const [id, stage] of Object.entries(magazinStages)) {
  const code = source(id);
  const result = run(code);
  assert.deepEqual(result.output, stage.expected, id);
  assert.equal(result.prompts.length, id === 'lesson-01' ? 0 : 1, id);
  assert.ok(stage.steps.length && stage.current && stage.missing && stage.task && stage.hint && stage.next);
  assert.ok(stage.changedLines.every(line => line >= 1 && line <= code.split('\n').length));
  // No arrays, objects, arithmetic, conditions, functions, conversion or DOM before their lessons.
  assert.doesNotMatch(code, /\b(?:if|else|for|while|function|Number|Math|document|JSON|fetch)\b|=>|[{}\[\]+*?]/);
  if (id < 'lesson-03') assert.doesNotMatch(code, /\b(?:const|let|var)\b|=/);
  if (id < 'lesson-04') assert.doesNotMatch(code, /\b(?:true|false|null|undefined|typeof)\b/);
 }
});

test('magazin stages continue prior code and explain the sole buyer-name refactor', () => {
 assert.ok(source('lesson-02').startsWith(source('lesson-01') + '\n'));
 assert.deepEqual(source('lesson-03').split('\n').slice(0, 2), source('lesson-01').split('\n'));
 assert.match(magazinStages['lesson-03'].steps[0], /Sababi: ismni keyingi darslarda qayta ishlatish uchun saqlashimiz kerak/);
 assert.ok(source('lesson-04').startsWith(source('lesson-03') + '\n'));
 for (const id of ['lesson-03', 'lesson-04']) {
  assert.match(source(id), /const mahsulotNomi = "Noutbuk";/);
  assert.match(source(id), /const narx = 4500000\.5;/);
  assert.match(source(id), /const miqdor = 2;/);
 }
 const oldLines = source('lesson-03').split('\n').length;
 assert.deepEqual(magazinStages['lesson-04'].changedLines, source('lesson-04').split('\n').slice(oldLines).map((_, i) => oldLines + i + 1));
});

test('buyer input is preserved without coercion, a fallback or a second prompt', () => {
 for (const id of ['lesson-02', 'lesson-03', 'lesson-04']) {
  for (const name of ['Dilshod', '', null, '<b>Aziza</b>']) {
   const result = run(source(id), name);
   assert.equal(result.prompts.length, 1);
   assert.equal(result.output[2], String(name));
  }
 }
});

test('suggested tasks produce the promised output and retain data types', () => {
 assert.equal(run(source('lesson-01') + '\nconsole.log("Bugungi mahsulot: Noutbuk");').output.at(-1), 'Bugungi mahsulot: Noutbuk');
 const renamed = source('lesson-02').replace('Xaridor ismini kiriting (masalan, Aziza):', 'Buyurtmachi ismini kiriting:');
 assert.deepEqual(run(renamed).prompts, ['Buyurtmachi ismini kiriting:']);
 assert.equal(run(source('lesson-03').replace('const miqdor = 2;', 'const miqdor = 3;')).output.at(-1), '3');
 const changed = run(source('lesson-04').replace('const mavjud = true;', 'const mavjud = false;')).output;
 assert.equal(changed[7], 'false');
 assert.equal(changed[13], 'boolean');
});
