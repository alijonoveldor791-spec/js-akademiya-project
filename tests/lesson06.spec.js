import {test,expect} from '@playwright/test';
import {stubStudentSession} from './helpers/student-session.js';
import content from '../src/data/lessons/lesson06-content.json' with {type:'json'};

test('conversion labs cover parsing, cancellation, invalid values, calculators and safe output',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-06');await expect(page.locator('#theoryExtras section')).toHaveCount(16);
 await expect(page.locator('.lesson06-content [onclick],.lesson06-content script')).toHaveCount(0);
 await page.locator('#sec1In1').fill('20');await page.locator('#sec1In2').fill('30');await expect(page.locator('#sec1OutVal')).toContainText('2030');await page.locator('#sec1BtnNum').click();await expect(page.locator('#sec1OutVal')).toHaveText('50');
 for(const [input,result] of [['','0'],['   ','0'],['1e3','1000'],['0x10','16'],['12px','NaN']]){await page.locator('#lab1Input').fill(input);await expect(page.locator('#lab1ConvVal')).toHaveText(result);}
 await page.locator('#radixInput').fill('1111');await page.locator('#radBtn-2').click();await expect(page.locator('#radixResultVal')).toHaveText('15');
 await page.locator('#fuelDistSlider').fill('100');await page.locator('#fuelRateSlider').fill('8');await expect(page.locator('#fuelResultBig')).toHaveText('8 litr');
 await page.locator('#lab2Input').fill('12.5kg');await expect(page.locator('#lab2ResNum')).toHaveText('NaN');await expect(page.locator('#lab2ResInt')).toHaveText('12');await expect(page.locator('#lab2ResFlt')).toHaveText('12.5');await expect(page.locator('#lab2ResPlus')).toHaveText('NaN');
 await page.locator('[data-event-click="runPromptSim(false)"]').click();await expect(page.locator('#promptRawOut')).toHaveText('null');await expect(page.locator('#promptPlusOneOut')).toHaveText('1');
 await page.locator('#sec10LiveInput').fill('');await expect(page.locator('#sec10AsNumOut')).toContainText('NaN');await expect(page.locator('#sec10NumValOut')).toContainText('0');
 for(const [input,fragment] of [['','Ball kiritilmadi'],['Infinity',"To'g'ri son"],['101','Ball 0 dan 100'],['86','A’lo']]){await page.locator('#lab4Input').fill(input);await expect(page.locator('#lab4GradeBadge')).toContainText(fragment);}
 await page.locator('#lab5StrA').fill('<img src=x onerror=alert(1)>');await expect(page.locator('#lab5TableBody img')).toHaveCount(0);await expect(page.locator('#lab5TableBody')).toContainText('<img');
 await expect(page.locator('#errorsLabContainer>div')).toHaveCount(7);await page.locator('#errorsLabContainer button').first().click();await expect(page.locator('#errFix-1')).toBeVisible();
 await page.locator('#scInputA').fill('12.5');await page.locator('#scInputB').fill('7.9');await page.locator('[id="scOp-*"]').click();await expect(page.locator('#scResultDisplay')).toHaveText('98.75');await page.locator('[id="scOp-/"]').click();await page.locator('#scInputB').fill('0');await expect(page.locator('#scResultDisplay')).toContainText('Nolga');
 await page.locator('#smartMarketInput').fill('7925000');await page.locator('[data-event-click="checkSmartMarket()"]').click();await expect(page.locator('#smartMarketFeedback')).toContainText('Tabriklaymiz');
 await page.locator('#next').click();await page.locator('#prev').click();await page.locator('#sec1BtnNum').click();await expect(page.locator('#sec1OutVal')).toHaveText('50');expect(errors).toEqual([]);
});

test('all 12 practice tasks execute in the isolated runner, persist progress and stop infinite code',async({page})=>{
 await page.goto('/learn/lesson-06?tab=exercise');await expect(page.locator('#practiceTasks [data-practice]')).toHaveCount(12);
 const editorStyles=await page.locator('#taskUserCode').locator('..').evaluate(shell=>[...shell.children].map(element=>{
  const style=getComputedStyle(element);return {font:style.fontSize,line:style.lineHeight,padding:style.padding};
 }));expect(editorStyles[0]).toEqual(editorStyles[1]);
 for(let i=0;i<content.tasks.length;i++){
  await page.locator('#taskUserCode').fill(content.tasks[i].starter);await page.locator('[data-event-click="checkPracticeTask()"]').click();
  await expect(page.locator('#taskFeedback')).toContainText('Ajoyib');await expect(page.locator(`[data-practice="${i}"]`)).toBeChecked();
  if(i<content.tasks.length-1)await page.locator('#nextTaskBtn').click();
 }
 await page.reload();await page.locator('[data-tab="exercise"]').click();await expect(page.locator('#practiceTasks [data-practice]:checked')).toHaveCount(12);
 await page.locator('#taskUserCode').fill('while (true) {}');await page.locator('[data-event-click="checkPracticeTask()"]').click();await expect(page.locator('#taskFeedback')).toContainText('Xatolik',{timeout:6000});
 await page.locator('#nextTaskBtn').click();await expect(page.locator('#taskTitle')).toHaveText(content.tasks[1].title);
});

test('10-question assessment, notes, searchable glossary and mastery persist',async({page})=>{
 const {attempts}=await stubStudentSession(page);
 await page.goto('/learn/lesson-06?tab=quiz');await expect(page.locator('#quizPanel fieldset')).toHaveCount(10);
 for(let i=0;i<10;i++)await page.locator(`#quizPanel input[name=q${i}][value="${content.quiz[i].answer}"]`).check();
 await page.getByRole('button',{name:'Testni yakunlash',exact:true}).click();await expect(page.locator('#quizPanel h2')).toContainText('10/10');
 await page.getByRole('button',{name:'Qayta sinash',exact:true}).click();await expect(page.locator('#quizPanel fieldset')).toHaveCount(10);await expect(page.locator('#quizPanel input:checked')).toHaveCount(0);
 await page.reload();expect(attempts[0].correct).toBe(10);await expect(page.locator('#quizPanel fieldset')).toHaveCount(10);
 await page.locator('[data-tab="notes"]').click();await page.locator('#notes').fill('Number va parseFloat farqi');await page.locator('.mastery-chk').first().check();await expect(page.locator('#masteryPctBadge')).toContainText('10%');
 await page.locator('#glossarySearch').fill('radix');await expect(page.locator('#glossaryTableBody tr')).toHaveCount(1);await page.reload();await expect(page.locator('#notes')).toHaveValue('Number va parseFloat farqi');await expect(page.locator('.mastery-chk').first()).toBeChecked();
});

test('conversion content fits phones, tablets and desktop in both themes and reduced motion',async({page})=>{
 await page.goto('/learn/lesson-06');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});for(const theme of ['dark','light']){await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#errorsLabContainer button').first().click();await expect(page.locator('#errFix-1')).toBeVisible();await expect(page.locator('#masteryBarFill')).toHaveCSS('transition-duration','0s');
});
