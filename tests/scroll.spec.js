import {test,expect} from '@playwright/test';

for(const width of [390,1280])test(`quiz results, retry and tab changes reveal content at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:800});
 const questions=Array.from({length:18},(_,i)=>({questionId:`q${i}`,topic:{id:'basics',name:'Asoslar'},question:`${i+1}. JavaScript kodini qayerda bajarish mumkin?`,options:['Brauzerda','Faqat rasmda','Faqat matnda','Hech qayerda'],code:''}));
 await page.route('**/api/**',route=>{
  const pathname=new URL(route.request().url()).pathname;
  let result={};
  if(pathname==='/api/auth/session')result={authenticated:true,profile:{id:'scroll-test',login:'scroll-test',role:'student',name:'Sinovchi',profile:{fullName:'Sinovchi',avatar:''}}};
  else if(pathname==='/api/progress')result=route.request().method()==='GET'?{state:null}:{saved:true};
  else if(pathname==='/api/tests/lesson-01')result={available:true,deliveryId:'scroll-delivery',questions};
  else if(pathname==='/api/tests/lesson-01/submit')result={attempt:{attemptId:'scroll-attempt',lessonId:'lesson-01',score:100,correct:18,total:18,byTopic:{basics:{name:'Asoslar',correct:18,total:18}},wrong:[],answers:{}}};
  else if(pathname==='/api/lesson-videos')result={videos:{}};
  return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(result)});
 });
 await page.goto('/learn/lesson-01?tab=quiz');
 await expect(page.locator('#approvedTestForm')).toBeVisible();
 for(const q of questions)await page.locator(`input[name="${q.questionId}"][value="0"]`).check();
 await page.getByRole('button',{name:'Testni yakunlash',exact:true}).click();
 await expect(page.locator('#quizPanel h2')).toHaveText('100% · 18/18');
 const spacing=await page.locator('#quizPanel .ui-actions').evaluate(group=>{
  const [first,second]=[...group.children].map(el=>el.getBoundingClientRect());
  return second.top>=first.bottom?second.top-first.bottom:second.left-first.right;
 });
 expect(spacing).toBeGreaterThanOrEqual(8);
 await expect(page.locator('#quizPanel h2')).toBeInViewport();
 await expect.poll(()=>page.locator('#quizPanel').evaluate(el=>el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
 await page.getByRole('button',{name:'Qayta sinash',exact:true}).click();
 await expect(page.locator('#approvedTestForm')).toBeVisible();
 await expect(page.locator('#quizPanel h2')).toBeInViewport();
 await page.locator('#lessonSectionButtons [data-section-tab="notes"]').click();
 await expect(page.locator('#notesPanel')).toBeVisible();
 await expect.poll(()=>page.locator('#notesPanel').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight;})).toBe(true);
});
