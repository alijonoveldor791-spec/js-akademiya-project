import {escapeHTML as e} from '../components/lessonText.js';
import {navigateTo} from '../lib/router.js';
import {currentUser,loadTeacherSession,loginAdmin,googleConfig,googleSignIn,logoutTeacher} from '../services/teacherService.js';

let googleScript;
function loadGoogle(){
 if(window.google?.accounts?.id)return Promise.resolve(window.google);
 if(!googleScript)googleScript=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;script.onload=()=>resolve(window.google);script.onerror=()=>{script.remove();googleScript=null;reject(Error('Google yuklanmadi. Internet aloqasini tekshiring.'));};document.head.append(script);});
 return googleScript;
}
export function mountAuthPage(container,{notify}){
 let destroyed=false,revision=0;const registering=new URLSearchParams(location.search).get('mode')==='register';
 const message=text=>{const node=container.querySelector('[data-auth-error]');if(node)node.textContent=text;};
 const success=profile=>{if(destroyed)return;notify(`Xush kelibsiz, ${profile.name}!`);navigateTo(profile.role==='admin'?'/teacher':'/dashboard');};
 function draw(profile=null){
  const version=++revision;
  if(profile){container.innerHTML=`<main class="auth-page"><section class="panel auth-card"><h1>${e(profile.name)}</h1><p>${e(profile.email||profile.login||'Hisobga kirgansiz')}</p><button class="ghost-button" data-auth-logout>Hisobdan chiqish</button></section></main>`;container.querySelector('[data-auth-logout]').onclick=async()=>{try{await logoutTeacher();if(!destroyed)draw();}catch(error){message(error.message);}};return;}
  container.innerHTML=`<main class="auth-page"><section class="panel auth-card"><span class="learning-label">JAVASCRIPT AKADEMIYA</span><h1>${registering?'Ro‘yxatdan o‘tish yoki kirish':'Hisobga kirish'}</h1><p class="muted">${registering?'Yangi o‘quvchi Google orqali ro‘yxatdan o‘tadi. Hisobi bor o‘quvchi shu tugma bilan kiradi.':'O‘quvchi Google orqali, ustoz esa admin hisobi bilan kiradi.'}</p><section class="auth-student"><h2>O‘quvchi</h2><div class="auth-google" data-google-button></div><p class="muted auth-google-status" data-google-status role="status">Google orqali kirish yuklanmoqda…</p></section><div class="auth-divider">Ustoz kirishi</div><form id="adminLoginForm"><label>Login<input name="login" autocomplete="username" required maxlength="80"></label><label>Parol<input name="password" type="password" autocomplete="current-password" required maxlength="256"></label><p class="teacher-error" role="alert" data-auth-error></p><button type="submit" class="primary-button">Ustoz sifatida kirish</button></form><a href="/" data-route="/">Bosh sahifaga qaytish</a></section></main>`;
  container.querySelector('#adminLoginForm').onsubmit=async event=>{event.preventDefault();const form=event.currentTarget,button=form.querySelector('button');button.disabled=true;message('');try{const data=new FormData(form);success(await loginAdmin(data.get('login'),data.get('password')));}catch(error){if(!destroyed){message(error.message);button.disabled=false;}}};
  (async()=>{try{const config=await googleConfig();if(destroyed||version!==revision)return;const status=container.querySelector('[data-google-status]');if(!config.enabled){status.textContent='Google orqali kirish sozlanmagan. .env fayliga GOOGLE_CLIENT_ID kiriting.';return;}const google=await loadGoogle();if(destroyed||version!==revision)return;google.accounts.id.initialize({client_id:config.clientId,nonce:config.nonce,auto_select:false,callback:async response=>{if(destroyed||version!==revision)return;const button=container.querySelector('[data-google-button]');button?.setAttribute('aria-busy','true');try{const result=await googleSignIn(response.credential,config.nonce,response.state);success(result.profile);}catch(error){if(!destroyed){message(error.message);status.textContent='Google bilan kirish amalga oshmadi.';}}finally{button?.removeAttribute('aria-busy');}}});google.accounts.id.renderButton(container.querySelector('[data-google-button]'),{type:'standard',theme:'outline',size:'large',text:registering?'signup_with':'signin_with',width:300,state:config.state});status.textContent=registering?'Google akkauntingiz bilan ro‘yxatdan o‘ting. Hisobingiz bo‘lsa, shu tugma orqali kiring.':'Google akkauntingiz orqali kiring.';}catch(error){if(!destroyed&&version===revision)container.querySelector('[data-google-status]').textContent=error.message;}})();
 }
 container.innerHTML='<main class="auth-page"><p role="status">Hisob tekshirilmoqda…</p></main>';
 loadTeacherSession().catch(()=>currentUser()).then(profile=>{if(!destroyed)draw(profile);});
 return {destroy(){destroyed=true;revision++;}};
}
