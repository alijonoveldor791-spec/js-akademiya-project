import {test,expect} from '@playwright/test';
import {stubStudentSession} from './helpers/student-session.js';
import content from '../src/data/lessons/lesson07-content.json' with {type:'json'};

test('Math labs and all 36 universal methods work with scoped state and no repeating animation',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-07');await expect(page.locator('#theoryExtras section')).toHaveCount(18);
 await expect(page.locator('.lesson07-content [onclick],.lesson07-content script')).toHaveCount(0);
 await page.locator('#lab01Slider').fill('10');await expect(page.locator('#lab01Area')).toHaveText('314.16 cm²');
 await page.locator('#lab02Slider').fill('-4.7');await expect(page.locator('#lab02FloorVal')).toHaveText('-5');await expect(page.locator('#lab02TruncVal')).toHaveText('-4');
 await page.locator('#lab03Slider').fill('-15');await expect(page.locator('#lab03AbsVal')).toHaveText('15');await expect(page.locator('#lab03SignVal')).toHaveText('-1');
 await page.locator('#lab04Base').fill('-27');await expect(page.locator('#lab04SqrtVal')).toHaveText('NaN');await expect(page.locator('#lab04CbrtVal')).toHaveText('-3');
 await page.locator('#gradeAli').fill('100');await expect(page.locator('#lab05Max')).toHaveText('100');
 await page.locator('[data-event-click="rollDice(10)"]').click();await expect(page.locator('#diceTotalCount')).toHaveText('10');
 const face=Number(await page.locator('#diceResultText').textContent());expect(face).toBeGreaterThanOrEqual(1);expect(face).toBeLessThanOrEqual(6);
 await page.locator('#lab07Slider').fill('90');await expect(page.locator('#lab07Sin')).toHaveText('1.0000');
 await page.locator('#lab08X').fill('5');await page.locator('#lab08Y').fill('5');await expect(page.locator('#lab08Angle')).toHaveText('45.00°');
 await page.locator('#lab09Input').fill('1000');await expect(page.locator('#lab09Log10')).toHaveText('3');
 await page.locator('#lab10Slider').fill('0');await expect(page.locator('#lab10ResultVal')).toHaveText('0.000000');
 await page.locator('#lab11Input').fill('16');await expect(page.locator('#lab11Count')).toHaveText('27');await expect(page.locator('#lab11BitsGrid>div')).toHaveCount(32);
 await page.locator('#lab12Input').fill('0.1');await expect(page.locator('#lab12Bit32')).toHaveText('0.10000000149011612');
 await page.locator('#lab13A').fill('6');await page.locator('#lab13B').fill('8');await expect(page.locator('#lab13Res')).toHaveText('10.0000 m');
 await expect(page.locator('#universalMethodSelect option')).toHaveCount(36);
 for(let i=0;i<content.methods.length;i++){
  const method=content.methods[i];await page.locator('#universalMethodSelect').selectOption(String(i));await expect(page.locator('#univCodeOutput')).toContainText('Math.'+method.name+'(');
  const expected=await page.evaluate(method=>{const fn=Math[method.name];return typeof fn==='function'&&method.args?String(method.args===1?fn(method.d1??0):fn(method.d1??0,method.d2??0)):null;},method);
  if(expected!==null)await expect(page.locator('#univResultOutput')).toHaveText(expected);
  else if(method.name==='random'){const value=Number(await page.locator('#univResultOutput').textContent());expect(value).toBeGreaterThanOrEqual(0);expect(value).toBeLessThan(1);}
 }
 await page.locator('[data-event-click="runPractice1()"]').click();await expect(page.locator('#prac1Out')).toContainText('153.94');
 await page.locator('#bugsGrid button').first().click();await expect(page.locator('#bugAns1')).toBeVisible();
 expect(await page.evaluate(()=>document.getAnimations().some(a=>a.effect.getTiming().iterations===Infinity))).toBe(false);expect(errors).toEqual([]);
});

test('16 tasks check answers and JavaScript, validate random ranges and persist progress',async({page})=>{
 await page.goto('/learn/lesson-07?tab=exercise');await expect(page.locator('#practiceTasks [data-practice]')).toHaveCount(16);
 await page.locator('#taskUserAnswer').fill('99985');await page.locator('[data-event-click="checkTaskAnswer()"]').click();await expect(page.locator('#taskFeedbackBox')).toHaveAttribute('data-result','incorrect');
 for(let i=0;i<content.tasks.length;i++){
  await page.locator('#taskUserAnswer').fill(content.tasks[i].sol);await page.locator('[data-event-click="checkTaskAnswer()"]').click();
  await expect(page.locator('#taskFeedbackBox')).toHaveAttribute('data-result','correct');await expect(page.locator(`[data-practice="${i}"]`)).toBeChecked();
  await page.locator('[data-event-click="nextTask()"]').click();
 }
 await page.reload();await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks [data-practice]:checked')).toHaveCount(16);
});

test('20-question quiz, notes and 13 mastery checks persist',async({page})=>{
 const {attempts}=await stubStudentSession(page);
 await page.goto('/learn/lesson-07?tab=quiz');await expect(page.locator('#quizPanel fieldset')).toHaveCount(20);
 for(let i=0;i<20;i++)await page.locator(`#quizPanel input[name=q${i}][value="${content.quiz[i].answer}"]`).check();
 await page.getByRole('button',{name:'Testni yakunlash',exact:true}).click();await expect(page.locator('#quizPanel h2')).toContainText('20/20');
 await page.getByRole('button',{name:'Qayta sinash',exact:true}).click();await expect(page.locator('#quizPanel fieldset')).toHaveCount(20);await expect(page.locator('#quizPanel input:checked')).toHaveCount(0);
 await page.reload();expect(attempts[0].correct).toBe(20);await expect(page.locator('#quizPanel fieldset')).toHaveCount(20);
 await page.locator('[data-tab="notes"]').click();await expect(page.locator('#checklistContainer input')).toHaveCount(13);
 await page.locator('#checklistContainer input').first().check();await expect(page.locator('#checklistPercent')).toHaveText('8%');await page.locator('#notes').fill('floor va trunc manfiy sonlarda farq qiladi.');
 await expect(page.locator('#lesson07Notes')).not.toContainText('DARS-PRO darslik pasporti');
 await page.reload();await expect(page.locator('#checklistContainer input').first()).toBeChecked();await expect(page.locator('#notes')).toHaveValue('floor va trunc manfiy sonlarda farq qiladi.');
});

test('Math content fits mobile and desktop in both themes and reduced motion',async({page})=>{
 await page.goto('/learn/lesson-07');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});for(const theme of ['dark','light']){await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#bugsGrid button').first().click();await expect(page.locator('#bugAns1')).toBeVisible();await expect(page.locator('#checklistBar')).toHaveCSS('transition-duration','0s');
});
