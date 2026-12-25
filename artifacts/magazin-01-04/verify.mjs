import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const context=await browser.newContext({viewport:{width:1440,height:1000},permissions:['clipboard-read','clipboard-write']});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const id of ['lesson-01','lesson-02','lesson-03','lesson-04']){
 await page.goto(`http://127.0.0.1:3000/learn/${id}?tab=lesson`);
 await page.locator('.magazin-project').waitFor();
 assert.equal(await page.locator('.magazin-project h3').count(),7);
 assert.equal(await page.locator('#secTheory + #magazinProjectMount').count(),1);
 assert.equal(await page.locator('.magazin-project [data-new-line]').count(),{'lesson-01':2,'lesson-02':1,'lesson-03':8,'lesson-04':13}[id]);
 await page.locator('[data-magazin-copy]').click();
 const copied=(await page.evaluate(()=>navigator.clipboard.readText())).replace(/\r\n/g,"\n");
 assert.equal(copied,fs.readFileSync(`public/projects/magazin/steps/${id}.js`,'utf8').trimEnd());
 const output=await page.evaluate(code=>{
  const output=[]; const previousLog=console.log, previousPrompt=window.prompt;
  console.log=(...args)=>output.push(args.map(String).join(' ')); window.prompt=()=> 'Aziza';
  try { new Function(code)(); } finally {console.log=previousLog;window.prompt=previousPrompt;}
  return output.join('\n');
 },copied);
 assert.equal(output,await page.locator('.magazin-result').textContent());
 await page.locator('.magazin-task-help summary').click();
 assert.equal(await page.locator('.magazin-task-help').getAttribute('open'),'');
 const response=await context.request.get(`http://127.0.0.1:3000/projects/magazin/steps/${id}.js`);
 assert.equal(response.status(),200);
 assert.equal((await response.text()).trimEnd(),copied);
 await page.locator('.magazin-project').screenshot({style:'.site-navbar { visibility: hidden !important; }',path:`artifacts/magazin-01-04/${id}-desktop.png`});
 console.log(`${id}: seven sections, placement, changes, copy, browser execution, expected output, hint and downloadable JS passed`);
}
await page.setViewportSize({width:360,height:800});
await page.locator('.magazin-project').scrollIntoViewIfNeeded();await page.waitForTimeout(500);
await page.locator('.magazin-project').screenshot({style:'.site-navbar { visibility: hidden !important; }',path:'artifacts/magazin-01-04/lesson-04-mobile.png'});
console.log('Mobile document width:',await page.evaluate(()=>document.documentElement.scrollWidth));
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),360);
await page.locator('#themeToggle').click();
await page.locator('.magazin-project').screenshot({style:'.site-navbar { visibility: hidden !important; }',path:'artifacts/magazin-01-04/lesson-04-light.png'});
await page.goto('http://127.0.0.1:3000/learn/lesson-05?tab=lesson');
await page.locator('#secTheory').waitFor();
assert.equal(await page.locator('.magazin-project').count(),0);
assert.deepEqual(errors,[]);
console.log('PASS: preview scope is 01–04; mobile, light theme and no page errors');
await browser.close();


