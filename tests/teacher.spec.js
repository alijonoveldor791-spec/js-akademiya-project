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
 await page.goto('/learn/lesson-07');
 const htmlDownload=page.waitForEvent('download');await page.locator('#secTheory [data-material-format="html"]').click();const html=await htmlDownload;const htmlPath=testInfo.outputPath('lesson.html');await html.saveAs(htmlPath);const text=await fs.readFile(htmlPath,'utf8');expect(text).toContain('Math');expect(text).toContain('data:image/png');expect(text).not.toContain('onclick=');
 const lessonWordDownload=page.waitForEvent('download');await page.locator('#secTheory [data-material-format="docx"]').click();const lessonWord=await lessonWordDownload;const lessonWordPath=testInfo.outputPath('lesson.docx');await lessonWord.saveAs(lessonWordPath);expect((await fs.readFile(lessonWordPath)).includes(Buffer.from('word/media/'))).toBe(true);
 const lessonPDFDownload=page.waitForEvent('download');await page.locator('#secTheory [data-material-format="pdf"]').click();const lessonPDF=await lessonPDFDownload;const lessonPDFPath=testInfo.outputPath('lesson.pdf');await lessonPDF.saveAs(lessonPDFPath);expect((await fs.readFile(lessonPDFPath)).subarray(0,4).toString()).toBe('%PDF');
 await page.locator('[data-tab="practice"]').click();
 const homeworkHTMLDownload=page.waitForEvent('download');await page.locator('#practicePanel [data-material-format="html"]').click();const homeworkHTML=await homeworkHTMLDownload;const homeworkHTMLPath=testInfo.outputPath('homework.html');await homeworkHTML.saveAs(homeworkHTMLPath);expect(await fs.readFile(homeworkHTMLPath,'utf8')).toContain('Amaliy topshiriqlar');
 const wordDownload=page.waitForEvent('download');await page.locator('#practicePanel [data-material-format="docx"]').click();const word=await wordDownload;const wordPath=testInfo.outputPath('homework.docx');await word.saveAs(wordPath);const zip=await fs.readFile(wordPath);expect(zip.subarray(0,2).toString()).toBe('PK');expect(zip.includes(Buffer.from('word/document.xml'))).toBe(true);
 const pdfDownload=page.waitForEvent('download');await page.locator('#practicePanel [data-material-format="pdf"]').click();const pdf=await pdfDownload;const pdfPath=testInfo.outputPath('homework.pdf');await pdf.saveAs(pdfPath);expect((await fs.readFile(pdfPath)).subarray(0,4).toString()).toBe('%PDF');
});
