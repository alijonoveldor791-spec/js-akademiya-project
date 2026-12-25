import {test,expect} from '@playwright/test';
import {lesson04} from '../src/data/lessons/lesson04.js';
import {dataTypeExercises} from '../src/data/exercises/dataTypes.js';
import {stubStudentSession} from './helpers/student-session.js';
const base='';
test('all ten labs work, source markup stays safe, and navigation remains usable',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/learn/lesson-04');
 await expect(page.locator('.lesson04-reading section')).toHaveCount(9);
 await page.locator('#varBoxInput').fill('Aziza');await expect(page.locator('#varBoxConsole')).toHaveText('Aziza');
 await page.locator('#strFirstName').fill('Aziza');await page.locator('#strLastName').fill('Aliyeva');await page.locator('#strAddSpace').check();await expect(page.locator('#strConsoleOut')).toContainText('Aziza Aliyeva');
 await page.locator('#strAddSpace').uncheck();await expect(page.locator('#strConsoleOut')).toContainText('AzizaAliyeva');
 await page.locator('#togglePhoneAnswerBtn').click();await expect(page.locator('#phoneAnswerBox')).toBeVisible();
 await page.locator('#calcNum1').fill('12');await page.locator('#calcNum2').fill('3');await page.locator('[data-op="*"]').click();await expect(page.locator('#calcConsoleOut')).toHaveText('36');
 await page.locator('[data-op="/"]').click();await page.locator('#calcNum2').fill('0');await expect(page.locator('#calcConsoleOut')).toContainText('Infinity');
 await page.locator('#diffVal1').fill('10');await page.locator('#diffVal2').fill('5');await expect(page.locator('#diffNumRes')).toHaveText('15');await expect(page.locator('#diffStrRes')).toHaveText('"105"');
 await page.locator('#boolAttended').uncheck();await expect(page.locator('#boolOut1')).toHaveText('false');
 await page.locator('.null-tab-btn[data-state="string"]').click();await expect(page.locator('#nullCodeLine')).toContainText('+998901234567');
 await page.locator('#carNameInput').fill('Malibu');await expect(page.locator('#carObjectOutput')).toContainText('Malibu');
 await page.locator('.arr-fruit-btn[data-idx="2"]').click();await expect(page.locator('#arrConsoleOut')).toContainText('Uzum');
 await page.locator('#typeofSelect').selectOption('4');await page.locator('#typeofRevealBtn').click();await expect(page.locator('#typeofResultVal')).toHaveText('"object"');
 await page.locator('[data-tab="practice"]').click();await page.locator('#shopName').fill('<img src=x onerror=alert(1)>');await page.locator('#shopPrice').fill('100000');await page.locator('#shopQty').fill('2');await page.locator('#shopDiscount').fill('10');await page.locator('#shopReceiptBtn').click();await expect(page.locator('#receiptBody')).toContainText('180');await expect(page.locator('#receiptBody img')).toHaveCount(0);await page.locator('[data-tab="lesson"]').click();
 await page.locator('[data-edit-code]').first().click();await expect(page.locator('#editor')).not.toHaveValue('');
 await page.goto(base+'/learn/lesson-03');await expect(page.locator('.lesson04-content')).toHaveCount(0);expect(errors).toEqual([]);
});
test('12-question assessment and all 15 practice tasks persist and retry correctly',async({page})=>{
 const {attempts}=await stubStudentSession(page);
 await page.goto(base+'/learn/lesson-04?tab=quiz');await expect(page.locator('#quizPanel fieldset')).toHaveCount(12);
 for(let i=0;i<12;i++)await page.locator('#quizPanel input[name=q'+i+'][value="'+(i===0?0:lesson04.quiz[i].answer)+'"]').check();
 await page.getByRole('button',{name:'Testni yakunlash',exact:true}).click();await expect(page.locator('#quizPanel h2')).toContainText('11/12');
 await page.locator('#quizPanel details summary').click();await expect(page.locator('#quizPanel details')).toContainText('8');
 await page.getByRole('button',{name:'Qayta sinash',exact:true}).click();await expect(page.locator('#quizPanel fieldset')).toHaveCount(12);await expect(page.locator('#quizPanel input:checked')).toHaveCount(0);
 await page.reload();expect(attempts[0].correct).toBe(11);await expect(page.locator('#quizPanel fieldset')).toHaveCount(12);
 await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks input')).toHaveCount(15);for(const input of await page.locator('#practiceTasks input').all())await input.check();await expect(page.locator('.lesson04-task-progress')).toContainText('15/15');
 await page.reload();await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks input:checked')).toHaveCount(15);
 await page.locator('[data-tab="notes"]').click();await page.locator('#notes').fill('Mening qaydim');await page.locator('.skill-checkbox').first().check();await page.reload();await expect(page.locator('#notes')).toHaveValue('Mening qaydim');await expect(page.locator('.skill-checkbox').first()).toBeChecked();
});
test('algorithm reference solutions pass the exercise checker',async({page})=>{
 await page.goto(base+'/learn/lesson-04?tab=exercise');
 for(const exercise of dataTypeExercises){const card=page.locator('[data-exercise="'+exercise.id+'"]');await card.locator('textarea').fill(exercise.solution);await card.locator('[data-action="check"]').click();await expect(card.locator('.console')).toContainText('Barcha sinovlar o‘tdi!');}
});
test('lesson content fits mobile, tablet and desktop in both themes',async({page})=>{
 await page.goto(base+'/learn/lesson-04');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});for(const theme of ['dark','light']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.locator('#kirish')).toBeVisible();}}
});
