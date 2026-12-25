import {test,expect} from '@playwright/test';
import {conditionalExercises,conditionalGroups} from '../src/data/exercises/conditionals.js';

test('lesson 10 shows all existing IF exercises once in seven explained groups',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-10?tab=exercise');
 const groups=page.locator('#exercisePanel [data-if-group]');
 await expect(groups).toHaveCount(7);
 await expect(page.locator('#exercisePanel [data-exercise]')).toHaveCount(30);
 expect(await page.locator('#exercisePanel [data-exercise]').evaluateAll(cards=>cards.map(card=>card.dataset.exercise))).toEqual(conditionalExercises.map(exercise=>exercise.id));
 for(const [i,group] of conditionalGroups.entries()){
  await expect(groups.nth(i).locator('h2')).toHaveText(group.title);
  await expect(groups.nth(i).locator('[data-exercise]')).toHaveCount(group.last-group.first+1);
  await expect(groups.nth(i).locator('header')).toContainText(group.example);
 }
 for(const exercise of conditionalExercises){
  const card=page.locator(`[data-exercise="${exercise.id}"]`);
  await expect(card.locator('[data-hint-stage]')).toHaveCount(2);
  await expect(card).toContainText('Kirish namunasi:');
  await expect(card).toContainText('Chiqish namunasi:');
  await expect(card.locator('textarea')).toHaveValue(exercise.starter);
  await expect(card.locator('[data-action="solution"]')).toBeDisabled();
 }
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 const card=page.locator('[data-exercise="IF25"]');
 await card.locator('[data-hint-stage="1"] summary').click();
 await expect(card.locator('[data-hint-stage="1"] p')).toBeVisible();
 await expect(card.locator('[data-hint-stage="2"] p')).toBeHidden();
 await card.locator('[data-hint-stage="2"] summary').click();
 await expect(card.locator('[data-hint-stage="2"] p')).toBeVisible();
 await card.locator('textarea').fill(conditionalExercises.find(exercise=>exercise.id==='IF25').solution);
 await card.locator('[data-action="check"]').click();
 await expect(card.locator('.exercise-status')).toHaveText('✓ Yechilgan');
 await page.reload();
 await expect(page.locator('[data-exercise="IF25"] .exercise-status')).toHaveText('✓ Yechilgan');
 expect(errors).toEqual([]);
});

test('all existing IF reference solutions pass in the actual isolated worker',async({page})=>{
 await page.goto('/learn/lesson-10');
 const failures=await page.evaluate(async exercises=>{
  const {createExecution}=await import('/src/components/codeRunner.js');
  const {equalResult}=await import('/src/services/exerciseChecker.js');
  const failures=[];
  for(const exercise of exercises){
   const result=await new Promise(resolve=>createExecution({source:exercise.solution,mode:'check',tests:exercise.tests,timeout:2500,onMessage:message=>{if(['results','error','timeout'].includes(message.type))resolve(message);}}));
   if(result.type!=='results'||!exercise.tests.every((test,i)=>equalResult(result.actual[i],test.expected)))failures.push({id:exercise.id,error:result.text});
  }
  return failures;
 },conditionalExercises);
 expect(failures).toEqual([]);
});
