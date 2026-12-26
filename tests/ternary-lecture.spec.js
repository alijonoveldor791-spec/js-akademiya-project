import {test,expect} from '@playwright/test';
import {lesson11} from '../src/data/lessons/lesson11.js';

test('supplied lecture, copy buttons, closed answers, ternary simulator and gift lab work',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 await page.goto('/learn/lesson-11?tab=lesson');
 const reading=page.locator('#theoryExtras .lesson-reading');
 await expect(reading.locator('h2')).toHaveText('JavaScriptda Ternary operator');
 await expect(reading.locator('.reading-code')).toHaveCount(11);
 await expect(reading).not.toContainText('=== KOD');
 await expect(reading).not.toContainText('magazinNomi');
 await expect(reading.locator('svg[aria-label="Ternary operator blok-sxemasi"]')).toBeVisible();
 const answers=reading.locator('details');
 await expect(answers).not.toHaveAttribute('open');
 await answers.locator('summary').click();
 await expect(answers).toContainText('1 — "A", 2 — "Toq", 3 — 1.');
 await reading.locator('.copy-reading-code').nth(1).click();
 await expect.poll(()=>page.evaluate(async()=>(await navigator.clipboard.readText()).replace(/\r\n/g,'\n'))).toBe(lesson11.code);
 await expect(page.locator('#editor')).toHaveValue(lesson11.code);
 await page.locator('#runCode').click();
 await expect(page.locator('#output')).toContainText('Velosiped');
 await page.locator('#ternaryWords').evaluate(el=>{el.value='499';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await expect(page.locator('[data-ternary-result]')).toHaveText('Kitob');
 await page.locator('#ternaryWords').evaluate(el=>{el.value='500';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await expect(page.locator('[data-ternary-result]')).toHaveText('Velosiped');
 await expect(page.locator('#simulatorMount')).not.toContainText('else if');
});

test('known old shop lab is replaced without resetting lesson progress or personal code',async({page})=>{
 const record={startedAt:'2026-01-01T00:00:00.000Z',practice:[0,2],quiz:{score:4,answers:[0,1,1,1,0]},attempts:2,tests:{saved:{score:80}}};
 await page.addInitScript(({draft,record})=>{
  localStorage.setItem('js-akademiya-progress-v1',JSON.stringify({records:{'lesson-11':record},drafts:{'lesson-11':draft},notes:{'lesson-11':'Shaxsiy qayd'}}));
 },{draft:lesson11.legacyLabCode,record});
 await page.goto('/learn/lesson-11?tab=lesson');
 await expect(page.locator('#editor')).toHaveValue(lesson11.code);
 const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('js-akademiya-progress-v1')));
 expect(stored.records['lesson-11']).toEqual(record);
 expect(stored.notes['lesson-11']).toBe('Shaxsiy qayd');
 await page.locator('#editor').fill('console.log("Mening kodim");');
 await page.locator('#nav a[data-route="/learn/lesson-10?tab=lesson"]').click();
 await page.locator('#nav a[data-route="/learn/lesson-11?tab=lesson"]').click();
 await expect(page.locator('#editor')).toHaveValue('console.log("Mening kodim");');
});
