import {test,expect} from '@playwright/test';
test('magazin lesson renders theory, tasks and knowledge quiz on desktop and mobile',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/learn/lesson-11');
 await expect(page.locator('#title')).toHaveText('Ternary operator');
 await expect(page.getByRole('heading',{name:'Magazinga qo‘shamiz',exact:true})).toHaveCount(0);
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
 await page.locator('[data-tab="practice"]').click();
 await expect(page.getByRole('heading',{name:'Magazinga qo‘shamiz',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Keyingi darsda nima qo‘shamiz',exact:true})).toBeHidden();
 await page.locator('[data-tab="exercise"]').click();
 await expect(page.locator('#practiceTasks .exercise-card')).toHaveCount(3);
 await expect(page.locator('#topicHomeworkList .exercise-card')).toHaveCount(2);
 await expect(page.locator('#topicHomeworkList')).not.toContainText('undefined');
 await page.locator('[data-tab="quiz"]').click();
 await expect(page.locator('[data-tab="quiz"]')).toHaveText('Bilimni tekshirish');
 await expect(page.locator('#quizPanel')).toContainText('Test topshirish va natijangizni saqlash uchun tizimga kiring.');
 expect(errors).toEqual([]);
});
