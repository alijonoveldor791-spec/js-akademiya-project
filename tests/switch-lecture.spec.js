import {test,expect} from '@playwright/test';
import {lesson12} from '../src/data/lessons/lesson12.js';

test('switch reading, copy button, lab and simulator work on desktop and mobile',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-12?tab=lesson');
 await expect(page.locator('#layout')).toHaveClass(/redesign-lesson/);
 const reading=page.locator('#theoryExtras .lesson-reading');
 await expect(reading.locator('h2')).toHaveText('switch operatori');
 await expect(reading.locator('.reading-code')).toHaveCount(5);
 await expect(reading).not.toContainText('=== KOD');
 await expect(reading.locator('svg[aria-label="switch operatori blok-sxemasi"]')).toBeVisible();
 await reading.locator('.copy-reading-code').nth(1).click();
 await expect.poll(()=>page.evaluate(async()=>(await navigator.clipboard.readText()).replace(/\r\n/g,'\n'))).toBe(lesson12.code);
 await expect(page.locator('#editor')).toHaveValue(lesson12.code);
 await page.locator('#runCode').click();
 await expect(page.locator('#output')).toContainText('Pul yechish');
 await expect(page.locator('[data-switch-result]')).toHaveText('Pul yechish');
 await expect(page.locator('[data-switch-case="2"]')).toHaveClass(/flow-active/);
 await expect(page.locator('[data-switch-case="3"]')).not.toHaveClass(/flow-active/);
 await page.locator('#switchWithoutBreak').check();
 await expect(page.locator('[data-switch-result]')).toHaveText('Pul yechish\nTelefonga to‘lov');
 await expect(page.locator('[data-switch-case="2"]')).toHaveClass(/flow-active/);
 await expect(page.locator('[data-switch-case="3"]')).toHaveClass(/flow-active/);
 await expect(page.locator('[data-switch-case="1"]')).not.toHaveClass(/flow-active/);
 await page.locator('[data-switch-choice="1"]').click();
 await expect(page.locator('[data-switch-result]')).toHaveText('Balansingiz\nPul yechish\nTelefonga to‘lov');
 await page.locator('#switchWithoutBreak').uncheck();
 await expect(page.locator('[data-switch-result]')).toHaveText('Balansingiz');
 await expect(page.locator('[data-switch-case="2"]')).not.toHaveClass(/flow-active/);
 await page.locator('[data-switch-choice="9"]').click();
 await expect(page.locator('[data-switch-result]')).toHaveText('Bunday bo‘lim yo‘q');
 await expect(page.locator('[data-switch-case="default"]')).toHaveClass(/flow-active/);
 await page.locator('[data-switch-choice="text-1"]').click();
 await expect(page.locator('[data-switch-result]')).toHaveText('Bunday bo‘lim yo‘q');
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 expect(errors).toEqual([]);
});

for(const [index,draft] of [lesson12.legacyLabCode,...lesson12.legacyLabCodes].entries())test(`switch rewrite preserves progress and custom drafts from old sample ${index+1}`,async({page})=>{
 const record={startedAt:'2026-01-01T00:00:00.000Z',practice:[0,1],quiz:{score:3,answers:[0,1,2,0,1]},attempts:2,tests:{old:{score:60}}};
 await page.addInitScript(({record,draft})=>localStorage.setItem('js-akademiya-progress-v1',JSON.stringify({records:{'lesson-12':record},drafts:{'lesson-12':draft},notes:{'lesson-12':'Switch qaydi'}})),{record,draft});
 await page.goto('/learn/lesson-12?tab=lesson');
 await expect(page.locator('#editor')).toHaveValue(lesson12.code);
 const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('js-akademiya-progress-v1')));
 expect(state.records['lesson-12']).toEqual(record);
 expect(state.notes['lesson-12']).toBe('Switch qaydi');
 await page.locator('#editor').fill('console.log("Shaxsiy switch mashqi");');
 await page.locator('#nav a[data-route="/learn/lesson-11?tab=lesson"]').click();
 await page.locator('#nav a[data-route="/learn/lesson-12?tab=lesson"]').click();
 await expect(page.locator('#editor')).toHaveValue('console.log("Shaxsiy switch mashqi");');
});
