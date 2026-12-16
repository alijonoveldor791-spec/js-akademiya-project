import {lessons} from '../data/curriculum.js';
import {escapeHTML as e} from '../components/lessonText.js';
import {loadTeacherSession,loginTeacher,logoutTeacher,videoIndex,uploadLessonVideo} from '../services/teacherService.js';
import {downloadMaterial,downloadIcon} from '../services/materialExport.js';

export function mountTeacherPage(container,{notify}){
 let destroyed=false,upload=null,selected=null,videos={},query='';
 const controller=new AbortController(),signal=controller.signal;
 container.innerHTML='<main class="teacher-page"><p role="status">O‘qituvchi profili yuklanmoqda…</p></main>';
 const drawLogin=(error='')=>{
  container.innerHTML=`<main class="teacher-page"><section class="panel teacher-login"><span class="learning-label">O‘QITUVCHI PROFILI</span><h1>O‘qituvchi sifatida kirish</h1><p class="muted">Darslarga video qo‘shish va o‘quv materiallarini boshqarish uchun kiring.</p><form id="teacherLoginForm"><label>Login<input name="login" autocomplete="username" required maxlength="80"></label><label>Parol<input name="password" type="password" autocomplete="current-password" required maxlength="256"></label><p class="teacher-error" role="alert">${e(error)}</p><button class="primary-button" type="submit">Kirish</button></form></section></main>`;
  container.querySelector('form').onsubmit=async event=>{
   event.preventDefault();const form=event.currentTarget,button=form.querySelector('button');button.disabled=true;
   try{const data=new FormData(form);const profile=await loginTeacher(data.get('login'),data.get('password'));if(profile.role!=='admin')throw Error('Ustoz hisobi talab qilinadi.');if(!destroyed)await drawDashboard(profile);}
   catch(error){if(!destroyed){form.querySelector('[role=alert]').textContent=error.message;button.disabled=false;}}
  };
 };
 function drawRows(){
  const rows=lessons.filter(lesson=>(lesson.title+' '+lesson.number).toLocaleLowerCase('uz').includes(query));
  container.querySelector('#teacherLessonList').innerHTML=rows.map(lesson=>`<article class="teacher-lesson-row" data-lesson="${lesson.id}"><div><span class="learning-label">${e(String(lesson.number).padStart(2,'0'))}</span><h3>${e(lesson.title)}</h3><p class="muted teacher-video-status">${videos[lesson.id]?`Video: ${e(videos[lesson.id].name)}`:'Video hali qo‘shilmagan'}</p><div class="teacher-upload-progress hidden" role="status"></div></div><div class="teacher-row-actions"><button type="button" class="ghost-button" data-upload="${lesson.id}" ${upload?'disabled':''}>${videos[lesson.id]?'Videoni almashtirish':'Video yuklash'}</button><a class="ghost-button" href="/learn/${lesson.id}?tab=video" data-route="/learn/${lesson.id}?tab=video">Darsni ochish</a><div class="teacher-download-group"><span>To‘liq to‘plam</span>${downloadButtons(lesson.id,'bundle')}</div></div></article>`).join('')||'<p class="muted">Mos dars topilmadi.</p>';
 }
 const downloadButtons=(id,kind)=>`<label class="material-format-label">Format <select class="material-format-select" data-format-for="${id}" aria-label="${id} darslik formatini tanlang"><option value="pdf">PDF</option><option value="html">HTML</option><option value="docx">Word (DOCX)</option></select></label><button type="button" class="ghost-button material-download" data-download="${id}" data-kind="${kind}">${downloadIcon}<span>Yuklab olish</span></button>`;
 async function drawDashboard(profile){
  try{videos=await videoIndex();}catch(error){notify(error.message);}
  if(destroyed)return;
  container.innerHTML=`<main class="teacher-page"><header class="teacher-heading"><div><span class="learning-label">O‘QITUVCHI KABINETI</span><h1>${e(profile.name)}</h1><p class="muted">Login: ${e(profile.login)} · O‘qituvchi</p></div><button type="button" class="ghost-button" id="teacherLogout">Hisobdan chiqish</button></header><section class="panel"><h2>Dars materiallari</h2><p class="muted">Har bir darsga MP4, WebM yoki OGG video yuklang. Video hajmi 1 GB gacha.</p><label class="teacher-search">Darsni qidirish<input id="teacherLessonSearch" type="search" placeholder="Mavzu nomi yoki raqami…"></label><input id="teacherVideoFile" type="file" accept="video/mp4,video/webm,video/ogg,.mp4,.webm,.ogg" hidden><div id="teacherLessonList"></div></section></main>`;
  container.querySelector('#teacherLessonSearch').oninput=event=>{query=event.target.value.toLocaleLowerCase('uz').trim();drawRows();};
  container.querySelector('#teacherLogout').onclick=async()=>{await logoutTeacher();if(!destroyed)drawLogin();};
  container.querySelector('#teacherVideoFile').onchange=async event=>{
   const file=event.target.files[0];if(!file||!selected)return;const id=selected;
   if(file.size>1024*1024*1024){notify('Video hajmi 1 GB dan oshmasin.');event.target.value='';return;}
   const row=container.querySelector(`[data-lesson="${id}"]`),progress=row?.querySelector('.teacher-upload-progress');
   if(progress){progress.classList.remove('hidden');progress.textContent='Video yuklanmoqda: 0%';}
   container.querySelectorAll('[data-upload]').forEach(button=>button.disabled=true);
   upload=uploadLessonVideo(id,file,value=>{if(progress)progress.textContent=`Video yuklanmoqda: ${value}%`;});
   try{videos[id]=await upload.promise;if(!destroyed)notify('Video darsga qo‘shildi.');}catch(error){if(!destroyed)notify(error.message);}finally{upload=null;if(!destroyed){event.target.value='';drawRows();}}
  };
  drawRows();
 }
 container.addEventListener('click',async event=>{
  const uploadButton=event.target.closest('[data-upload]');if(uploadButton&&!upload){selected=uploadButton.dataset.upload;container.querySelector('#teacherVideoFile').click();}
  const button=event.target.closest('[data-download]');if(button){button.disabled=true;try{const format=container.querySelector(`[data-format-for="${button.dataset.download}"]`).value;await downloadMaterial(button.dataset.download,button.dataset.kind,format);notify('Fayl tayyor.');}catch(error){notify(error.message);}finally{if(button.isConnected)button.disabled=false;}}
 },{signal});
 loadTeacherSession().then(profile=>{if(!destroyed)profile?.role==='admin'?drawDashboard(profile):drawLogin(profile?'Bu sahifa faqat ustozlar uchun.':'');}).catch(error=>{if(!destroyed)drawLogin(error.message);});
 return {destroy(){destroyed=true;controller.abort();upload?.abort();}};
}
