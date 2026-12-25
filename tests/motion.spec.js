import {test,expect} from '@playwright/test';
import {stubStudentSession} from './helpers/student-session.js';

test('motion tokens, tactile controls and lab reveals share the calm timing system',async({page})=>{
 test.setTimeout(120000);
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-04');
 const tokens=await page.evaluate(()=>{
  const css=getComputedStyle(document.documentElement);
  return ['--dur-fast','--dur-normal','--dur-slow'].map(token=>css.getPropertyValue(token).trim());
 });expect(tokens).toEqual(['150ms','250ms','380ms']);
 await expect(page.locator('#calcNum1')).toHaveCSS('transition-duration','0.18s');
 await expect(page.locator('#skillsProgressBar')).toHaveCSS('transition-duration','0.38s');
 await page.locator('#theoryExtras #calcNum1').fill('42');
 const fade=await page.locator('#theoryExtras #calcConsoleOut').evaluate(el=>el.getAnimations().map(a=>a.effect.getTiming().duration));
 expect(fade).toContain(180);
 await page.locator('#theoryExtras #togglePhoneAnswerBtn').click();
 const answer=page.locator('#theoryExtras #phoneAnswerBox');
 await expect(answer).toBeVisible();await expect(answer.locator('..').locator('..')).toHaveCSS('transition-duration','0.28s');
 await page.locator('#theoryExtras #togglePhoneAnswerBtn').click();await expect(answer).toBeHidden();
 await page.goto('/learn/lesson-03');
 const details=page.locator('#theoryExtras details').first();
 await details.locator('summary').click();await expect(details).toHaveAttribute('open','');
 await details.locator('summary').click();await expect(details).not.toHaveAttribute('open','');
 await page.locator('[data-tab="practice"]').click();
 await expect(page.locator('#practicePanel')).toBeVisible();
 const loops=await page.evaluate(()=>document.getAnimations().filter(a=>a.effect.getTiming().iterations===Infinity).length);
 expect(loops).toBe(0);expect(errors).toEqual([]);
});

test('reduced motion disables CSS, JS fades and explicit smooth scrolling while controls still work',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/learn/lesson-04');
 await expect(page.locator('#calcNum1')).toHaveCSS('transition-duration','0s');
 await expect(page.locator('#skillsProgressBar')).toHaveCSS('transition-duration','0s');
 await page.locator('#calcNum1').fill('25');
 await expect(page.locator('#calcConsoleOut')).toHaveText('30');
 await page.locator('#togglePhoneAnswerBtn').click();await expect(page.locator('#phoneAnswerBox')).toBeVisible();
 await page.locator('#togglePhoneAnswerBtn').click();await expect(page.locator('#phoneAnswerBox')).toBeHidden();
 await page.locator('#outlineToggle').click();await expect(page.locator('#lessonRightPanel')).toBeVisible();
 await page.locator('#outlineToggle').click();await expect(page.locator('#lessonRightPanel')).toBeHidden();
 const state=await page.evaluate(async()=>{
  const {motionScrollBehavior}=await import('/src/lib/motion.js');
  return {scroll:motionScrollBehavior(),animations:document.getAnimations().length};
 });expect(state).toEqual({scroll:'instant',animations:0});
});

test('button feedback, keyboard checkboxes, dropdowns and modal closing retain their behavior',async({page})=>{
 await stubStudentSession(page);
 await page.goto('/learn/lesson-04');
 await expect(page.locator('#navProfileBtn')).toBeVisible();
 const button=page.locator('#togglePhoneAnswerBtn');await button.scrollIntoViewIfNeeded();await button.hover();
 await expect(button).toHaveCSS('transform','none');
 await page.mouse.down();await expect(button).toHaveCSS('transition-duration','0.12s');await page.mouse.up();
 const expected=String(!await page.locator('#boolAttended').isChecked());
 await page.locator('#boolAttended').focus();await page.keyboard.press('Space');await expect(page.locator('#boolOut1')).toHaveText(expected);
 await page.locator('#navProfileBtn').click();await expect(page.locator('#navProfileMenu')).toBeVisible();
 await page.locator('#navProfileBtn').click();await expect(page.locator('#navProfileMenu')).toBeHidden();
 await page.locator('#globalSearchBtn').click();await expect(page.getByRole('dialog')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
});
