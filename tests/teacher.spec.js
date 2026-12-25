import {test,expect} from '@playwright/test';
import fs from 'node:fs/promises';

test('teacher signs in, uploads a video, and students can play it after logout',async({page})=>{
 test.skip(!process.env.TEACHER_TEST_PASSWORD,'Use a configured teacher account.');
 await page.goto('/teacher');await page.getByLabel('Login',{exact:true}).fill(process.env.TEACHER_TEST_LOGIN||'EldrAlijonov');await page.getByLabel('Parol',{exact:true}).fill(process.env.TEACHER_TEST_PASSWORD);await page.getByRole('button',{name:'Kirish',exact:true}).click();
 await expect(page.locator('.teacher-heading')).toContainText('O‘qituvchi');
 const bytes=await fs.readFile(new URL('./fixtures/teacher-sample.webm',import.meta.url));
 const row=page.locator('[data-lesson="setup-02"]');await row.locator('[data-upload]').click();await page.locator('#teacherVideoFile').setInputFiles({name:'teacher-test.webm',mimeType:'video/webm',buffer:Buffer.from(bytes)});
 await expect(row.locator('.teacher-video-status')).toContainText('teacher-test.webm');
 await page.reload();await expect(page.locator('.teacher-heading')).toContainText('O‘qituvchi');
 await page.locator('#teacherLogout').click();await expect(page.locator('#teacherLoginForm')).toBeVisible();
 await page.goto('/learn/setup-02?tab=video');await expect(page.locator('#videoMount video')).toBeVisible();await expect.poll(()=>page.locator('#videoMount video').evaluate(video=>video.readyState)).toBeGreaterThanOrEqual(1);
 await page.reload();await expect(page.locator('#videoMount video')).toBeVisible();
});

test('lesson and homework download icons create real HTML, Word and PDF files',async({page},testInfo)=>{
 test.setTimeout(90000);
 await page.route('**/api/auth/login',route=>route.fulfill({json:{authenticated:true,profile:{name:'Sinov ustoz',login:'teacher-test',role:'admin'}}}));
 await page.route('**/api/exports/pages',route=>route.fulfill({json:{pages:[{data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/S2cAAAAASUVORK5CYII=',width:1,height:1}]}}));
 await page.route('**/api/exports/pdf',route=>route.fulfill({status:200,contentType:'application/pdf',body:'%PDF-1.4\n%%EOF'}));
 await page.goto('/');
 await page.evaluate(async()=>{const auth=await import('/src/services/authService.js');await auth.loginAccount('teacher-test','test-password');const router=await import('/src/lib/router.js');router.navigateTo('/learn/lesson-07');});
 await expect(page.locator('#title')).toHaveText('Math kutubxonasi');
 const lessonToolbar=page.locator('#secTheory .material-downloads');
 const htmlDownload=page.waitForEvent('download');await lessonToolbar.locator('select').selectOption('html');await lessonToolbar.locator('button.material-download').click();const html=await htmlDownload;const htmlPath=testInfo.outputPath('lesson.html');await html.saveAs(htmlPath);const text=await fs.readFile(htmlPath,'utf8');expect(text).toContain('Math');expect(text).toContain('data:image/png');expect(text).not.toContain('onclick=');
 const lessonWordDownload=page.waitForEvent('download');await lessonToolbar.locator('select').selectOption('docx');await lessonToolbar.locator('button.material-download').click();const lessonWord=await lessonWordDownload;const lessonWordPath=testInfo.outputPath('lesson.docx');await lessonWord.saveAs(lessonWordPath);expect((await fs.readFile(lessonWordPath)).includes(Buffer.from('word/media/'))).toBe(true);
 const lessonPDFDownload=page.waitForEvent('download');await lessonToolbar.locator('select').selectOption('pdf');await lessonToolbar.locator('button.material-download').click();const lessonPDF=await lessonPDFDownload;const lessonPDFPath=testInfo.outputPath('lesson.pdf');await lessonPDF.saveAs(lessonPDFPath);expect((await fs.readFile(lessonPDFPath)).subarray(0,4).toString()).toBe('%PDF');
 await page.locator('[data-tab="exercise"]').click();const homeworkToolbar=page.locator('#topicAssignmentsMount .material-downloads');
 const homeworkHTMLDownload=page.waitForEvent('download');await homeworkToolbar.locator('select').selectOption('html');await homeworkToolbar.locator('button.material-download').click();const homeworkHTML=await homeworkHTMLDownload;const homeworkHTMLPath=testInfo.outputPath('homework.html');await homeworkHTML.saveAs(homeworkHTMLPath);expect(await fs.readFile(homeworkHTMLPath,'utf8')).toContain('Amaliy topshiriqlar');
 const wordDownload=page.waitForEvent('download');await homeworkToolbar.locator('select').selectOption('docx');await homeworkToolbar.locator('button.material-download').click();const word=await wordDownload;const wordPath=testInfo.outputPath('homework.docx');await word.saveAs(wordPath);const zip=await fs.readFile(wordPath);expect(zip.subarray(0,2).toString()).toBe('PK');expect(zip.includes(Buffer.from('word/document.xml'))).toBe(true);
 const pdfDownload=page.waitForEvent('download');await homeworkToolbar.locator('select').selectOption('pdf');await homeworkToolbar.locator('button.material-download').click();const pdf=await pdfDownload;const pdfPath=testInfo.outputPath('homework.pdf');await pdf.saveAs(pdfPath);expect((await fs.readFile(pdfPath)).subarray(0,4).toString()).toBe('%PDF');
});
