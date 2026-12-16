import {test,expect} from '@playwright/test';

test('guest navigation shows separate login and registration actions',async({page})=>{
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:false,profile:null}}));
 await page.route('**/api/auth/google/config',route=>route.fulfill({json:{enabled:false}}));
 await page.goto('/');await expect(page.getByRole('link',{name:'Kirish',exact:true})).toBeVisible();await page.getByRole('link',{name:'Ro‘yxatdan o‘tish',exact:true}).click();
 await expect(page).toHaveURL(/\/auth\?mode=register/);await expect(page.getByRole('heading',{name:'Ro‘yxatdan o‘tish yoki kirish'})).toBeVisible();
});

test('student Google sign-in reaches the dashboard and shows Google profile',async({page})=>{
 let profile=null;
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:!!profile,profile}}));
 await page.route('**/api/auth/google/config',route=>route.fulfill({json:{enabled:true,clientId:'test-client',nonce:'nonce-test',state:'state-test'}}));
 await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'application/javascript',body:`window.google={accounts:{id:{initialize(config){window.testGoogle=config},renderButton(el,options){el.innerHTML='<button type="button" id="testGoogle">Google orqali kirish</button>';el.firstChild.onclick=()=>window.testGoogle.callback({credential:'signed-token',state:options.state})}}}};`}));
 await page.route('**/api/auth/google',async route=>{profile={name:'Google Student',login:'student@example.com',email:'student@example.com',photo:'https://example.com/avatar.png',role:'student'};await route.fulfill({status:201,json:{authenticated:true,profile}});});
 await page.goto('/auth');await page.locator('#testGoogle').click();await expect(page).toHaveURL(/\/dashboard$/);await expect(page.getByRole('link',{name:/O.*qishni davom ettirish/})).toBeVisible();await expect(page.getByRole('link',{name:'Kirish',exact:true})).toHaveCount(0);await expect(page.getByRole('link',{name:/Ro.*yxatdan o.*tish/})).toHaveCount(0);await page.locator('#navProfileBtn').click();await expect(page.locator('.nav-profile-head')).toContainText('Google Student');await expect(page.locator('.nav-profile-head')).toContainText('student@example.com');await expect(page.getByRole('menuitem',{name:'Mening profilim'})).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#navProfileMenu')).toBeHidden();await expect(page.locator('#navProfileBtn')).toBeFocused();
});

test('admin login errors are clear and success opens the teacher dashboard',async({page})=>{
 let profile=null;
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:!!profile,profile}}));
 await page.route('**/api/auth/google/config',route=>route.fulfill({json:{enabled:false}}));
 await page.route('**/api/admin/login',async route=>{const input=route.request().postDataJSON();if(input.password!=='correct-password')return route.fulfill({status:401,json:{error:'Login yoki parol noto‘g‘ri.'}});profile={name:'Ustoz',login:'admin',role:'admin'};await route.fulfill({status:200,json:{authenticated:true,profile}});});
 await page.route('**/api/lesson-videos',route=>route.fulfill({json:{videos:{}}}));
 await page.goto('/auth');await page.getByLabel('Login',{exact:true}).fill('admin');await page.getByLabel('Parol',{exact:true}).fill('wrong');await page.getByRole('button',{name:'Ustoz sifatida kirish'}).click();await expect(page.getByRole('alert')).toContainText('Login yoki parol noto‘g‘ri');
 await page.getByLabel('Parol',{exact:true}).fill('correct-password');await page.getByRole('button',{name:'Ustoz sifatida kirish'}).click();await expect(page).toHaveURL(/\/teacher$/);await expect(page.locator('.teacher-heading')).toContainText('Ustoz');await expect(page.getByRole('link',{name:'Ustoz paneli'}).first()).toBeVisible();await expect(page.getByRole('link',{name:/O.*qishni davom ettirish/})).toHaveCount(0);await expect(page.locator('#navProfileBtn')).toBeVisible();await page.locator('#navProfileBtn').click();await expect(page.getByRole('menuitem',{name:'Ustoz paneli'})).toBeVisible();await expect(page.getByRole('menuitem',{name:'Mening profilim'})).toHaveCount(0);
});

test('student is denied the admin page and guests are redirected from the dashboard',async({page})=>{
 const student={name:'Oquvchi',email:'student@example.com',login:'student@example.com',role:'student'};
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:true,profile:student}}));
 await page.goto('/teacher');await expect(page.locator('#teacherLoginForm')).toBeVisible();await expect(page.getByRole('alert')).toContainText('faqat ustozlar');
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:false,profile:null}}));
 await page.goto('/dashboard');await expect(page).toHaveURL(/\/auth$/);
});

test('navbar uses one row and moves the main links into the hamburger at tablet and phone widths',async({page})=>{
 await page.route('**/api/teacher/session',route=>route.fulfill({json:{authenticated:false,profile:null}}));await page.goto('/');
 for(const width of [1100,640,390]){await page.setViewportSize({width,height:820});const dimensions=await page.locator('.site-navbar-inner').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,height:el.getBoundingClientRect().height}));expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client);expect(dimensions.height).toBeLessThan(80);}
 await page.setViewportSize({width:1099,height:820});await expect(page.locator('.nav-mobile-btn')).toBeVisible();await expect(page.locator('.nav-links')).toBeHidden();await page.locator('#navMobileToggle').click();await expect(page.locator('#mobileNavDrawer')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#mobileNavDrawer')).toBeHidden();
});
