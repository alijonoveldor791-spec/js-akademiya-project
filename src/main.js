import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/lesson04.css';
import './styles/lesson04-utilities.css';
import './styles/lesson04-content.css';
import './styles/learning-layout.css';
import './styles/lesson05-utilities.css';
import './styles/lesson05.css';
import './styles/lesson06-utilities.css';
import './styles/lesson06.css';
import './styles/lesson07-utilities.css';
import './styles/lesson07.css';
import './styles/motion.css';
import './styles/teacher.css';
import './styles/auth.css';
import './styles/redesign.css';
import './styles/magazin.css';
import {mountAuthPage} from './pages/AuthPage.js';
import {mountTeacherPage} from './pages/TeacherPage.js';
import {loadTeacherSession,currentUser,getServerProgress,saveServerProgress,saveServerProfile,updateCurrentProfile} from './services/authService.js';
import {installMotion,motionScrollBehavior} from './lib/motion.js';

import { lessons } from './lib/course.js';
import { loadState, saveState, exportProgress, importProgress,setStorageAccount,mergeProgressStates } from './lib/storage.js';
import { parseRoute, navigateTo, bindRouteLinks } from './lib/router.js';
import { renderNavbar, bindNavbarEvents } from './components/layout/Navbar.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderCoursesPage } from './pages/CoursesPage.js';
import { renderDashboardPage } from './pages/DashboardPage.js';
import { mountLearnPage } from './pages/LearnPage.js';
import { mountReviewPage } from './pages/ReviewPage.js';
import { renderAboutPage } from './pages/AboutPage.js';
import { renderAuthorPage } from './pages/AuthorPage.js';
import { stopCode } from './components/codeRunner.js';
import { stopSimulatorTimers } from './components/InteractiveSimulators.js';

let state = loadState();
state.completed = state.completed.filter(id => lessons.some(item => item.id === id));

const root = document.querySelector('#app');
root.innerHTML = `
  <div id="navbarMount"></div>
  <div id="pageMount"></div>
  <div id="toast" role="status" aria-live="polite"></div>
`;

const navbarMount = document.getElementById('navbarMount');
const pageMount = document.getElementById('pageMount');
const toastEl = document.getElementById('toast');

let activePage = null;
let learnController = null;
let teacherController = null;
let authController = null;
let reviewController = null;

function notify(message) {
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toastEl.classList.remove('visible'), 3000);
}

let progressSyncReady=false,progressSaveTimer=null;
function persist() {
  if (!saveState(state)) {
    notify('Ma’lumot saqlanmadi. Brauzer xotirasi to‘lgan bo‘lishi mumkin.');
  }
  if(progressSyncReady&&currentUser()?.role==='student'){
    clearTimeout(progressSaveTimer);progressSaveTimer=setTimeout(()=>saveServerProgress(state).catch(error=>notify(error.message)),350);
  }
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme === 'light' ? 'light' : 'dark';
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-label', state.theme === 'dark' ? "Yorug'" : "Qorong'i");
    toggleBtn.title = state.theme === 'dark' ? "Yorug'" : "Qorong'i";
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  persist();
  renderNav(parseRoute());
}

function handleImportState(nextState) {
  state = {
    ...nextState,
    completed: nextState.completed.filter(id => lessons.some(item => item.id === id))
  };
  persist();
  applyTheme();
  if (activePage !== 'learn') {
    renderApp({ forceRemount: true });
  }
}

function updateDocumentTitle(route) {
  const titles = {
    home: 'JavaScript Akademiya | 0-modul + 47 dars',
    auth: 'Kirish va ro‘yxatdan o‘tish | JavaScript Akademiya',
    teacher:'Ustoz kabineti | JavaScript Akademiya',
    courses: 'Kurslar katalogi | JavaScript Akademiya',
    dashboard: 'O‘quv paneli | JavaScript Akademiya',
    review: 'Tahlil va o‘zlashtirish | JavaScript Akademiya',
    learn: 'Dars muhiti | JavaScript Akademiya',
    about: 'Loyiha haqida | JavaScript Akademiya',
    author: 'Loyiha muallifi | JavaScript Akademiya'
  };
  document.title = titles[route.page] || titles.home;
}

async function handleProfileUpdate(nextProfile) {
  state.profile = nextProfile;
  persist();
  try{state.profile=await saveServerProfile(nextProfile);updateCurrentProfile(state.profile);persist();}catch(error){notify(error.message);}
  renderNav(parseRoute());
}

function renderNav(route) {
  navbarMount.innerHTML = renderNavbar({ route, state });
  bindNavbarEvents(navbarMount, {
    route,
    state,
    notify,
    onToggleTheme: toggleTheme,
    onSaveProfile: handleProfileUpdate,
    onExport: () => exportProgress(state),
    onImportFile: async file => {
      try {
        const imported = await importProgress(file);
        handleImportState(imported);
        if (activePage === 'learn') {
          renderApp({ forceRemount: true });
        }
        notify('Natijalar tiklandi');
      } catch (err) {
        notify('Import xatosi: ' + err.message);
      }
    }
  });
  if(activePage==='learn')learnController?.refreshNavigation();
}

function scrollToAnchorIfNeeded(route) {
  if (!route.anchor) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  requestAnimationFrame(() => {
    const el = document.getElementById(route.anchor);
    if (el) el.scrollIntoView({ behavior: motionScrollBehavior(), block: 'start' });
  });
}

function renderApp({ forceRemount = false } = {}) {
  const route = parseRoute();
  updateDocumentTitle(route);
  renderNav(route);
  applyTheme();

  if (route.page === 'learn' && activePage === 'learn' && learnController && !forceRemount) {
    learnController.updateLesson(route.lessonId || state.lastLesson || 'setup-01', route.tab);
    return;
  }

  if (learnController) {
    learnController.destroy();
    learnController = null;
  }
  teacherController?.destroy();teacherController=null;
  authController?.destroy();authController=null;
  reviewController?.destroy();reviewController=null;
  stopCode();
  stopSimulatorTimers();
  activePage = route.page;
  if(route.page==='auth'){authController=mountAuthPage(pageMount,{notify});return;}
  if(route.page==='teacher'){teacherController=mountTeacherPage(pageMount,{notify});return;}
  if(route.page==='review'){
    const show=profile=>{if(profile?.role==='student')reviewController=mountReviewPage(pageMount,{lessonId:route.lessonId,attemptId:route.attemptId,notify});else if(profile?.role==='admin')pageMount.innerHTML='<main class="page-container"><section class="panel"><h1>403 — Ruxsat yo‘q</h1><p>AI tahlil faqat o‘quvchilar uchun.</p></section></main>';else navigateTo('/auth');};
    if(currentUser())show(currentUser());else{pageMount.innerHTML='<main class="auth-page"><p role="status">Hisob tekshirilmoqda…</p></main>';loadTeacherSession().then(show).catch(()=>navigateTo('/auth'));}return;
  }

  if (route.page === 'home') {
    renderHomePage(pageMount, { state, persist });
    scrollToAnchorIfNeeded(route);
    return;
  }

  if (route.page === 'courses') {
    renderCoursesPage(pageMount, { state, persist });
    scrollToAnchorIfNeeded(route);
    return;
  }

  if (route.page === 'dashboard') {
    if (!currentUser()) {
      pageMount.innerHTML = '<main class="auth-page"><p role="status">Hisob tekshirilmoqda…</p></main>';
      loadTeacherSession().then(profile => { if (!profile) navigateTo('/auth'); else renderApp({ forceRemount: true }); }).catch(() => navigateTo('/auth'));
      return;
    }
    renderDashboardPage(pageMount, {
      state,
      persist,
      onImportState: handleImportState,
      notify,
      onProfileUpdated: nextProfile => handleProfileUpdate(nextProfile)
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (route.page === 'about') {
    renderAboutPage(pageMount);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (route.page === 'author') {
    renderAuthorPage(pageMount, { notify });
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (route.page === 'learn') {
    learnController = mountLearnPage(pageMount, {
      state,
      initialLessonId: route.lessonId || state.lastLesson || 'setup-01',
      initialTab: route.tab,
      persist,
      notify,
      onImportState: handleImportState,
      onNavigate: navigateTo
    });
  }
}

bindRouteLinks(document, target => navigateTo(target));
window.addEventListener('popstate', () => renderApp());
window.addEventListener('hashchange', () => renderApp());
window.addEventListener('akademiya:navigate', () => renderApp());

applyTheme();
installMotion(document.body);
renderApp();
let storageLogin=null,sessionRevision=0;
window.addEventListener('akademiya:auth-session',async()=>{
 const revision=++sessionRevision,user=currentUser(),login=user?.login?.toLowerCase()||null;
 if(login!==storageLogin){
  const guestState=storageLogin===null?state:null;progressSyncReady=false;storageLogin=login;setStorageAccount(login);state=loadState();
  if(user?.role==='student'){
   state=mergeProgressStates(state,guestState||{});state.profile=user.profile||state.profile;
   try{const remote=await getServerProgress();if(revision!==sessionRevision)return;state=mergeProgressStates(remote||{},state);state.profile=user.profile||state.profile;saveState(state);await saveServerProgress(state);progressSyncReady=true;}catch(error){notify(`Server bilan progress sinxronlanmadi: ${error.message}`);}
  }
  state.completed=state.completed.filter(id=>lessons.some(item=>item.id===id));
  if(!['auth','teacher'].includes(activePage)){renderApp({forceRemount:true});return;}
 }
 renderNav(parseRoute());
});
window.addEventListener('akademiya:progress-updated',async()=>{if(currentUser()?.role!=='student')return;try{const remote=await getServerProgress();state=mergeProgressStates(remote||{},state);saveState(state);if(activePage==='dashboard')renderApp({forceRemount:true});}catch(error){notify(error.message);}});
loadTeacherSession().catch(()=>{});
