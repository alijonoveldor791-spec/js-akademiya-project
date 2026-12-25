import {test,expect} from '@playwright/test';

async function stubGoogle(page,mode='signup'){
 await page.route('**/api/auth/google/config',route=>route.fulfill({json:{enabled:true,clientId:'test-client',nonce:'nonce-test',state:'state-test'}}));
 await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'application/javascript',body:`window.google={accounts:{id:{initialize(config){window.testGoogle=config},renderButton(el,options){el.innerHTML='<button type="button" id="testGoogle">Google bilan davom etish</button>';el.firstChild.onclick=()=>window.testGoogle.callback({credential:'signed-token',state:options.state})}}}};`}));
}

test('guest can open the student registration step',async({page})=>{
 await page.route('**/api/auth/session',route=>route.fulfill({json:{authenticated:false,profile:null}}));await page.goto('/');
 await page.getByRole('link',{name:/Ro.*yxatdan o.*tish/}).first().click();await expect(page).toHaveURL(/\/auth\?mode=register/);await expect(page.getByRole('heading',{name:/O.*quvchi sifatida ro.*yxatdan/})).toBeVisible();
});

test('Google-verified student sets a password, then returns through shared login',async({page})=>{
 let profile=null,googleMode='';
 await page.route('**/api/auth/session',route=>route.fulfill({json:{authenticated:!!profile,profile}}));await stubGoogle(page);
 await page.route('**/api/auth/google',async route=>{googleMode=route.request().postDataJSON().mode;await route.fulfill({status:200,json:{passwordSetupRequired:true,profile:{name:'Google Student',email:'student@example.com'}}});});
 await page.route('**/api/auth/password/setup',async route=>{expect(route.request().postDataJSON().password).toBe('student-pass-123');profile={name:'Google Student',login:'student@example.com',email:'student@example.com',photo:'https://example.com/avatar.png',role:'student',profile:{fullName:'Google Student',goal:'',bio:'',avatar:'https://example.com/avatar.png'}};await route.fulfill({status:201,json:{authenticated:true,profile}});});
 await page.route('**/api/auth/login',async route=>{const input=route.request().postDataJSON();if(input.login!=='student@example.com'||input.password!=='student-pass-123')return route.fulfill({status:401,json:{error:'Login yoki parol noto‘g‘ri.'}});profile={name:'Google Student',login:'student@example.com',email:'student@example.com',role:'student'};await route.fulfill({json:{authenticated:true,profile}});});
 await page.route('**/api/auth/logout',async route=>{profile=null;await route.fulfill({json:{authenticated:false,profile:null}});});
 await page.goto('/auth?mode=register');await page.locator('#testGoogle').click();await expect(page).toHaveURL(/mode=set-password/);expect(googleMode).toBe('signup');
 await page.getByLabel('Yangi parol').fill('student-pass-123');await page.getByLabel('Parolni tasdiqlang').fill('student-pass-123');await page.getByRole('button',{name:'Parolni saqlash'}).click();await expect(page).toHaveURL(/\/dashboard$/);
 await page.locator('#navProfileBtn').click();await page.locator('#navTeacherLogout').click();await expect(page).toHaveURL(/\/auth$/);await page.getByLabel('Login yoki email').fill('student@example.com');await page.locator('#accountLoginForm input[name=password]').fill('student-pass-123');await page.locator('#accountLoginForm button[type=submit]').click();await expect(page).toHaveURL(/\/dashboard$/);
});

test('shared login routes admins to the teacher panel and hides student actions',async({page})=>{
 let profile=null;
 await page.route('**/api/auth/session',route=>route.fulfill({json:{authenticated:!!profile,profile}}));await page.route('**/api/auth/google/config',route=>route.fulfill({json:{enabled:false}}));
 await page.route('**/api/auth/login',async route=>{const input=route.request().postDataJSON();if(input.login!=='admin'||input.password!=='correct-password')return route.fulfill({status:401,json:{error:'Login yoki parol noto‘g‘ri.'}});profile={name:'Ustoz',login:'admin',role:'admin'};await route.fulfill({json:{authenticated:true,profile}});});
 await page.route('**/api/lesson-videos',route=>route.fulfill({json:{videos:{}}}));
 await page.goto('/auth');await page.getByLabel('Login yoki email').fill('admin');await page.locator('#accountLoginForm input[name=password]').fill('wrong');await page.locator('#accountLoginForm button[type=submit]').click();await expect(page.locator('#accountLoginForm [data-auth-error]')).toContainText('Login yoki parol');
 await page.locator('#accountLoginForm input[name=password]').fill('correct-password');await page.locator('#accountLoginForm button[type=submit]').click();await expect(page).toHaveURL(/\/teacher$/);await expect(page.locator('.teacher-heading')).toContainText('Ustoz');await expect(page.locator('#navProfileBtn')).toBeVisible();await page.locator('#navProfileBtn').click();await expect(page.getByRole('menuitem',{name:'Ustoz paneli'})).toBeVisible();await expect(page.getByRole('menuitem',{name:'Mening profilim'})).toHaveCount(0);
});

test('guests go to login from protected pages and students receive 403 on teacher page',async({page})=>{
 let profile=null;await page.route('**/api/auth/session',route=>route.fulfill({json:{authenticated:!!profile,profile}}));await page.goto('/dashboard');await expect(page).toHaveURL(/\/auth$/);
 profile={name:'Oquvchi',email:'student@example.com',login:'student@example.com',role:'student'};await page.goto('/teacher');await expect(page.getByRole('heading',{name:/403/})).toBeVisible();
});

test('navbar stays in one row and moves links into the hamburger at 1100px',async({page})=>{
 await page.route('**/api/auth/session',route=>route.fulfill({json:{authenticated:false,profile:null}}));await page.goto('/');
 for(const width of [1100,640,390]){await page.setViewportSize({width,height:820});const d=await page.locator('.site-navbar-inner').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,height:el.getBoundingClientRect().height}));expect(d.scroll).toBeLessThanOrEqual(d.client);expect(d.height).toBeLessThan(80);}
 await page.setViewportSize({width:1099,height:820});await expect(page.locator('.nav-mobile-btn')).toBeVisible();await expect(page.locator('.nav-links')).toBeHidden();await page.locator('#navMobileToggle').click();await expect(page.locator('#mobileNavDrawer')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#mobileNavDrawer')).toBeHidden();
});
