import {test,expect} from '@playwright/test';
import {lesson05} from '../src/data/lessons/lesson05.js';
import {stubStudentSession} from './helpers/student-session.js';

test('arithmetic content and every interactive lab work without globals or unsafe HTML',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-05');
 await expect(page.locator('.lesson05-content>section')).toHaveCount(13);
 await expect(page.locator('.lesson05-content [onclick],.lesson05-content script')).toHaveCount(0);
 await expect(page.locator('#cartFinalDisplay')).toHaveText('279 000 so‘m');
 await page.locator('#section-1 [data-event-click]').filter({hasText:'+'}).first().click();
 await expect(page.locator('#mouseQtyDisplay')).toHaveText('3');
 await expect(page.locator('#cartFinalDisplay')).toHaveText('351 000 so‘m');
 await page.locator('#section-2 [data-event-click]').first().click();await expect(page.locator('#exprTooltipBox')).toContainText('Ifoda');
 await page.locator('.op-row').nth(2).focus();await page.keyboard.press('Enter');await expect(page.locator('#opSimResult')).toHaveText('40');
 await page.locator('.op-row').nth(6).click();await expect(page.locator('#opSimB')).toBeHidden();await expect(page.locator('#opSimResult')).toHaveText('11');
 await page.locator('#toggleAliBtn').click();await expect(page.locator('#aliAnswerBox')).toBeVisible();await page.locator('#toggleAliBtn').click();await expect(page.locator('#aliAnswerBox')).toBeHidden();
 await page.locator('#concatVal1').fill('10');await expect(page.locator('#concatResultValue')).toHaveText('"105"');await page.locator('#type1NumBtn').click();await expect(page.locator('#concatResultValue')).toHaveText('15');
 await page.locator('#concatVal1').fill('<img src=x onerror=alert(1)>');await page.locator('#type1StrBtn').click();await expect(page.locator('#concatResultValue img')).toHaveCount(0);
 await page.locator('#damageSlider').fill('80');await expect(page.locator('#hpRatioLabel')).toHaveText('20/100');
 await page.locator('#matrixRowsSlider').fill('2');await page.locator('#matrixColsSlider').fill('5');await expect(page.locator('#matrixTotalLabel')).toHaveText('10');
 await page.locator('#dailySalaryInput').fill('100000');await expect(page.locator('#salaryCodeBlock')).toContainText(/2[,\s]200[,\s]000/);
 for(const id of ['grade1','grade2','grade3','grade4'])await page.locator('#'+id).selectOption('5');await expect(page.locator('#gradeAvgResult')).toHaveText('5');
 await page.locator('#itemsSlider').fill('25');await page.locator('#capacitySlider').fill('8');await expect(page.locator('#fullBoxesCount')).toHaveText('3');await expect(page.locator('#remainderItemsCount')).toHaveText('1');await expect(page.locator('.arithmetic-box')).toHaveCount(4);
 await page.locator('#evenOddSlider').fill('49');await expect(page.locator('#evenOddBadge')).toHaveText('Toq son');
 await page.locator('#sideSlider').fill('3');await expect(page.locator('#squareAreaCenter')).toHaveText('9 cm²');await expect(page.locator('#cubeVolSvgText')).toHaveText('27');
 await page.locator('#section-10 [data-event-click]').first().click();await expect(page.locator('#preStep2')).not.toHaveClass(/opacity-50/);
 await page.locator('#section-11 [data-event-click]').first().click();await expect(page.locator('#compoundXVal')).toHaveText('30');
 await page.locator('#nextStepBtn').click();await expect(page.locator('#stepExprDisplay')).toHaveText('5 + 8 * 4 - 10 / 2');
 await page.locator('#coercionTableBody button').first().click();await expect(page.locator('#coer-res-0')).not.toHaveClass(/opacity-0/);
 await page.locator('[data-arithmetic-edit]').first().click();await expect(page.locator('#editor')).not.toHaveValue('');
 // Re-entering the lesson must not accumulate event listeners or multiply actions.
 await page.locator('#next').click();await page.locator('#prev').click();await page.locator('#section-11 [data-event-click]').first().click();await expect(page.locator('#compoundXVal')).toHaveText('30');
 expect(errors).toEqual([]);
});

test('36-question quiz and seven practices persist and can be retried',async({page})=>{
 const {attempts}=await stubStudentSession(page);
 await page.goto('/learn/lesson-05?tab=quiz');await expect(page.locator('#quizPanel fieldset')).toHaveCount(36);
 for(let i=0;i<lesson05.quiz.length;i++)await page.locator(`#quizPanel input[name=q${i}][value="${lesson05.quiz[i].answer}"]`).check();
 await page.getByRole('button',{name:'Testni yakunlash',exact:true}).click();await expect(page.locator('#quizPanel h2')).toContainText('36/36');
 await page.getByRole('button',{name:'Qayta sinash',exact:true}).click();await expect(page.locator('#quizPanel fieldset')).toHaveCount(36);await expect(page.locator('#quizPanel input:checked')).toHaveCount(0);
 await page.reload();expect(attempts[0].correct).toBe(36);await expect(page.locator('#quizPanel fieldset')).toHaveCount(36);
 await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks input')).toHaveCount(7);await page.locator('#practiceTasks input').first().check();await page.reload();await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks input').first()).toBeChecked();
});

test('arithmetic lesson fits all screen sizes, both themes and reduced motion',async({page})=>{
 await page.goto('/learn/lesson-05');
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:900});
  for(const theme of ['dark','light']){await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#toggleAliBtn').click();await expect(page.locator('#aliAnswerBox')).toBeVisible();await expect(page.locator('#hpBarFill')).toHaveCSS('transition-duration','0s');
});
