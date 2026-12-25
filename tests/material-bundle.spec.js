import {test,expect} from '@playwright/test';

test('every lesson exports instructions, labs and homework with offline styles and images',async({page})=>{
 test.setTimeout(120000);
 await page.goto('/learn/lesson-06');
 const result=await page.evaluate(async()=>{
  const {buildMaterial}=await import('/src/services/materialExport.js');
  const {lessons}=await import('/src/data/curriculum.js');
  const result=[];
  for(const lesson of lessons){
   const {html}=await buildMaterial(lesson);
   const doc=new DOMParser().parseFromString(html,'text/html');
   result.push({id:lesson.id,lab:doc.body.textContent.includes('Kod laboratoriyasi'),home:doc.body.textContent.includes('Uyga vazifa'),tasks:lesson.practices.every(task=>doc.body.textContent.includes(task.level)),images:[...doc.images].every(image=>image.getAttribute('src').startsWith('data:')),css:doc.querySelector('style').textContent.includes('--panel'),scripts:doc.scripts.length,handlers:!!doc.querySelector('[onclick],[onerror]')});
  }
  return result;
 });
 expect(result).toHaveLength(53);
 for(const lesson of result){expect(lesson,lesson.id).toMatchObject({lab:true,home:true,tasks:true,images:true,css:true,scripts:0,handlers:false});}
 await expect(page.locator('[data-export-host]')).toHaveCount(0);
});

test('downloaded lesson preserves styled content and every conversion practice',async({page},testInfo)=>{
 await page.route('**/api/auth/login',route=>route.fulfill({json:{authenticated:true,profile:{name:'Sinov ustoz',login:'teacher-test',role:'admin'}}}));
 await page.goto('/');await page.evaluate(async()=>{const auth=await import('/src/services/authService.js');await auth.loginAccount('teacher-test','test-password');const router=await import('/src/lib/router.js');router.navigateTo('/learn/lesson-06');});await expect(page.locator('#title')).toHaveText('Kiritilgan matnni songa aylantirish');const toolbar=page.locator('#secTheory .material-downloads');await toolbar.locator('select').selectOption('html');const downloadEvent=page.waitForEvent('download');await toolbar.locator('button.material-download').click();const download=await downloadEvent;
 expect(download.suggestedFilename()).toBe('lesson-06-toliq-toplam.html');const filename=testInfo.outputPath('bundle.html');await download.saveAs(filename);
 const fs=await import('node:fs/promises');const html=await fs.readFile(filename,'utf8');
 await page.setContent(html);await expect(page.getByRole('heading',{name:'Kod laboratoriyasi',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Barcha laboratoriya topshiriqlari va ko‘rsatmalari'})).toBeVisible();
 expect(html).toContain('Smart Market');
 expect(await page.locator('.lesson06-content').count()).toBeGreaterThan(1);
 expect(await page.locator('.panel').first().evaluate(element=>getComputedStyle(element).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
 await page.screenshot({path:testInfo.outputPath('bundle-preview.png')});
});
