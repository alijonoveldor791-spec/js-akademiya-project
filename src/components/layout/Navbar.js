import { siteConfig } from '../../config/site.js';
import { escapeHTML } from '../lessonText.js';
import { openModal, closeModal } from '../ui/index.js';
import { lessons, exercises } from '../../data/curriculum.js';
import { navigateTo } from '../../lib/router.js';
import {teacherProfile,logoutTeacher,hasResolvedSession} from '../../services/authService.js';

function renderUserMenu({ avatarVisual, profileName, profileEmail, isAdmin }) {
  const links = isAdmin
    ? '<a role="menuitem" class="nav-profile-item" href="/teacher" data-route="/teacher">Ustoz paneli</a>'
    : '<a role="menuitem" class="nav-profile-item" href="/dashboard#profile" data-route="/dashboard#profile">Mening profilim</a><a role="menuitem" class="nav-profile-item" href="/dashboard#results" data-route="/dashboard#results">Mening natijalarim</a>';
  return `<div class="nav-profile-wrap"><button type="button" id="navProfileBtn" class="nav-profile-btn" aria-label="${isAdmin ? 'Ustoz' : 'Profil'} menyusi" aria-haspopup="menu" aria-expanded="false" title="Profil">${avatarVisual}</button><div id="navProfileMenu" class="nav-profile-menu hidden" role="menu" aria-label="${isAdmin ? 'Ustoz' : 'Profil'} menyusi"><div class="nav-profile-head"><div class="nav-profile-thumb">${avatarVisual}</div><div class="nav-profile-meta"><strong>${escapeHTML(profileName)}</strong><span>${escapeHTML(profileEmail)}</span></div></div><div class="nav-profile-divider"></div>${links}<button type="button" role="menuitem" class="nav-profile-item" id="navTeacherLogout">Chiqish</button></div></div>`;
}


function getInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function renderNavbar({ route, state }) {
  const isActive = item => {
    if (item.id === 'home' && route.page === 'home' && route.anchor !== 'curriculum') return true;
    if (item.id === 'curriculum' && ((route.page === 'home' && route.anchor === 'curriculum') || (route.page === 'courses' && route.anchor === 'curriculum'))) return true;
    if (item.id === 'courses' && route.page === 'courses' && route.anchor !== 'curriculum') return true;
    if (item.id === 'practice' && route.page === 'learn' && (route.tab === 'exercise' || route.tab === 'practice')) return true;
    if (item.id === 'about' && route.page === 'about') return true;
    if (item.id === 'author' && route.page === 'author') return true;
    return false;
  };

  const themeLabel = state.theme === 'dark' ? "Yorug'" : "Qorong'i";
  const themeIcon = state.theme === 'dark'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z"/></svg>';
  const continueTarget = `/learn/${state.lastLesson || 'setup-01'}`;
  const isHome = route.page === 'home';
  const user=teacherProfile(),isAdmin=user?.role==='admin',isStudent=user?.role==='student',isGuest=hasResolvedSession()&&!user;
  const profile = user?{...state?.profile,fullName:user.name,goal:isAdmin?'Ustoz':'O‘quvchi'}:state?.profile || { fullName: '', goal: '', bio: '', avatar: '' };
  const avatarSrc = user?.photo || profile.avatar || '';
  const profileName = user?.name || '';
  const initials = getInitials(profileName);
  const profileEmail = user?.email || user?.login || (isAdmin ? 'Administrator' : '');

  const avatarVisual = avatarSrc
    ? `<img class="nav-profile-avatar" src="${escapeHTML(avatarSrc)}" alt="${escapeHTML(profileName || 'Profil rasmi')}" />`
    : initials
      ? `<span class="nav-profile-initials" aria-hidden="true">${escapeHTML(initials)}</span>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

  return `
    <header class="site-navbar" data-auth-ready="${hasResolvedSession()?'true':'false'}">
      <div class="site-navbar-inner">
        <div class="nav-left-group">
          <a href="/" data-route="/" class="nav-brand">
            <span class="brand-icon" aria-hidden="true">${escapeHTML(siteConfig.shortMark)}</span>
            <span class="nav-brand-name">${escapeHTML(siteConfig.name)}</span>
          </a>
          ${
            !isHome
              ? `<a href="/" data-route="/" class="nav-back-home">← Bosh sahifa</a>`
              : ''
          }
        </div>

        ${
          isHome
            ? `<nav class="nav-links" aria-label="Asosiy navigatsiya">
                ${siteConfig.navLinks
                  .map(
                    item => `<a href="${escapeHTML(item.path)}" data-route="${escapeHTML(item.path)}" class="nav-link ${isActive(item) ? 'is-active' : ''}" ${isActive(item) ? 'aria-current="page"' : ''}>${escapeHTML(item.label)}</a>`
                  )
                  .join('')}
              </nav>`
            : ''
        }

        <div class="nav-actions">
          <button type="button" id="globalSearchBtn" class="ghost-button nav-icon-btn nav-utility-btn" aria-label="Qidiruv" title="Qidiruv">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button type="button" id="themeToggle" class="ghost-button nav-icon-btn nav-utility-btn" aria-label="${themeLabel}" title="${themeLabel}">${themeIcon}</button>
          <div class="nav-state-actions" aria-hidden="${hasResolvedSession()?'false':'true'}">
            ${isGuest?'<a href="/auth" data-route="/auth" class="ghost-button nav-auth-link nav-secondary-action">Kirish</a><a href="/auth?mode=register" data-route="/auth?mode=register" class="primary-button nav-auth-link nav-primary-action">Ro‘yxatdan o‘tish</a>':''}
            ${isStudent?`<a href="${escapeHTML(continueTarget)}" data-route="${escapeHTML(continueTarget)}" class="primary-button nav-primary-action">O‘qishni davom ettirish</a>${renderUserMenu({avatarVisual,profileName,profileEmail,isAdmin:false})}`:''}
            ${isAdmin?`<a href="/teacher" data-route="/teacher" class="primary-button nav-primary-action">Ustoz paneli</a>${renderUserMenu({avatarVisual,profileName,profileEmail,isAdmin:true})}`:''}
          </div>
          <div class="nav-mobile-overflow">
            ${isGuest?'<a href="/auth" data-route="/auth" class="ghost-button nav-auth-link nav-secondary-action">Kirish</a><a href="/auth?mode=register" data-route="/auth?mode=register" class="primary-button nav-auth-link nav-primary-action">Ro‘yxatdan o‘tish</a>':''}
            ${isStudent?`<a href="${escapeHTML(continueTarget)}" data-route="${escapeHTML(continueTarget)}" class="primary-button nav-primary-action">O‘qishni davom ettirish</a><a href="/dashboard#profile" data-route="/dashboard#profile" class="ghost-button nav-mobile-link">Mening profilim</a><a href="/dashboard#results" data-route="/dashboard#results" class="ghost-button nav-mobile-link">Mening natijalarim</a><button type="button" class="ghost-button nav-mobile-link" data-mobile-logout>Chiqish</button>`:''}
            ${isAdmin?'<a href="/teacher" data-route="/teacher" class="primary-button nav-primary-action">Ustoz paneli</a><button type="button" class="ghost-button nav-mobile-link" data-mobile-logout>Chiqish</button>':''}
          </div>
          <button type="button" id="navMobileToggle" class="icon-button nav-mobile-btn" aria-label="Menyuni ochish" aria-expanded="false">☰</button>
        </div>
      </div>

      <div id="mobileNavDrawer" class="mobile-nav-drawer hidden" aria-label="Mobil navigatsiya" aria-hidden="true" inert>
        ${
          isHome
            ? `<nav class="mobile-nav-links">
                ${siteConfig.navLinks
                  .map(
                    item => `<a href="${escapeHTML(item.path)}" data-route="${escapeHTML(item.path)}" class="mobile-nav-link ${isActive(item) ? 'is-active' : ''}">${escapeHTML(item.label)}</a>`
                  )
                  .join('')}
                <a href="/dashboard" data-route="/dashboard" class="mobile-nav-link">O‘quv paneli</a>
              </nav>`
            : `<nav class="mobile-nav-links">
                <a href="/" data-route="/" class="mobile-nav-link">← Bosh sahifa</a>
                ${route.page !== 'dashboard' ? '<a href="/dashboard" data-route="/dashboard" class="mobile-nav-link">O‘quv paneli</a>' : ''}
              </nav>`
        }
        <div class="mobile-nav-actions">
          <button type="button" id="mobileSearchBtn" class="ghost-button">Qidiruv</button>
          ${isGuest?'<a href="/auth" data-route="/auth" class="ghost-button">Kirish</a><a href="/auth?mode=register" data-route="/auth?mode=register" class="primary-button">Ro‘yxatdan o‘tish</a>':''}
          ${isStudent?`<a href="${escapeHTML(continueTarget)}" data-route="${escapeHTML(continueTarget)}" class="primary-button">O‘qishni davom ettirish</a><a href="/dashboard#profile" data-route="/dashboard#profile" class="mobile-nav-link">Mening profilim</a><a href="/dashboard#results" data-route="/dashboard#results" class="mobile-nav-link">Mening natijalarim</a><button type="button" class="ghost-button" data-mobile-logout>Chiqish</button>`:''}
          ${isAdmin?'<a href="/teacher" data-route="/teacher" class="primary-button">Ustoz paneli</a><button type="button" class="ghost-button" data-mobile-logout>Chiqish</button>':''}
        </div>
      </div>
    </header>
  `;
}

export function openGlobalSearchModal() {
  openModal({
    title: 'Darslar va masalalarni qidirish',
    bodyHTML: `
      <div class="search-modal-wrap">
        <label class="search-label" for="globalSearchInput">Mavzu, kalit so‘z yoki masala ID (masalan: sikl, DOM, Begin1)</label>
        <input id="globalSearchInput" type="search" placeholder="Masalan: o‘zgaruvchi, massiv, Begin5, async..." autocomplete="off" />
        <div id="globalSearchResults" class="search-results-list"></div>
      </div>
    `,
    onMount(backdrop) {
      const input = backdrop.querySelector('#globalSearchInput');
      const resultsEl = backdrop.querySelector('#globalSearchResults');

      const renderResults = q => {
        const term = q.toLocaleLowerCase('uz').trim();
        const matchedLessons = lessons
          .filter(
            l =>
              !term ||
              `${l.title} ${l.concept} ${l.id}`.toLocaleLowerCase('uz').includes(term)
          )
          .slice(0, term ? 8 : 6);

        const matchedExercises = term
          ? exercises
              .filter(ex =>
                `${ex.id} ${ex.title} ${ex.statement}`.toLocaleLowerCase('uz').includes(term)
              )
              .slice(0, 6)
          : [];

        if (!matchedLessons.length && !matchedExercises.length) {
          resultsEl.innerHTML = '<p class="muted">Mos dars yoki masala topilmadi.</p>';
          return;
        }

        const lessonHTML = matchedLessons
          .map(l => {
            const num = l.week === 0 ? '0-modul' : `${l.week}-hafta · ${l.number}-dars`;
            return `<a href="/learn/${escapeHTML(l.id)}" data-search-target="/learn/${escapeHTML(l.id)}" class="search-result-item">
              <div>
                <strong>${escapeHTML(l.title)}</strong>
                <p>${escapeHTML(l.concept)}</p>
              </div>
              <span class="search-result-meta">${escapeHTML(num)}</span>
            </a>`;
          })
          .join('');

        const exHTML = matchedExercises
          .map(
            ex => `<a href="/learn/${escapeHTML(ex.lessonId)}?tab=exercise" data-search-target="/learn/${escapeHTML(ex.lessonId)}?tab=exercise" class="search-result-item">
              <div>
                <strong>${escapeHTML(ex.id)} · ${escapeHTML(ex.title)}</strong>
                <p>${escapeHTML(ex.statement)}</p>
              </div>
              <span class="search-result-meta">Masala</span>
            </a>`
          )
          .join('');

        resultsEl.innerHTML = lessonHTML + exHTML;
      };

      renderResults('');
      input.focus();
      input.addEventListener('input', () => renderResults(input.value));
      resultsEl.addEventListener('click', event => {
        const link = event.target.closest('a[data-search-target]');
        if (!link) return;
        event.preventDefault();
        const target = link.dataset.searchTarget;
        closeModal();
        navigateTo(target);
      });
    }
  });
}

let navDocController = null;

export function bindNavbarEvents(container, { onToggleTheme, notify }) {
  navDocController?.abort();
  navDocController = new AbortController();
  const { signal } = navDocController;

  const themeBtn = container.querySelector('#themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', onToggleTheme);

  const searchBtn = container.querySelector('#globalSearchBtn');
  if (searchBtn) searchBtn.addEventListener('click', openGlobalSearchModal);

  const mobileSearchBtn = container.querySelector('#mobileSearchBtn');
  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', () => {
      const drawer = container.querySelector('#mobileNavDrawer');
      drawer?.classList.add('hidden');
      drawer?.setAttribute('aria-hidden', 'true');
      drawer?.setAttribute('inert', '');
      container.querySelector('#navMobileToggle')?.setAttribute('aria-expanded', 'false');
      openGlobalSearchModal();
    });
  }

  const profileBtn = container.querySelector('#navProfileBtn');
  const profileMenu = container.querySelector('#navProfileMenu');
  const closeProfileMenu = (restoreFocus = false) => {
    if (!profileMenu || !profileBtn) return;
    profileMenu.classList.add('hidden');
    profileBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) profileBtn.focus();
  };

  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', e => {
      e.stopPropagation();
      const opening = profileMenu.classList.contains('hidden');
      profileMenu.classList.toggle('hidden', !opening);
      profileBtn.setAttribute('aria-expanded', String(opening));
      if (opening) profileMenu.querySelector('[role="menuitem"]')?.focus();
    });

    profileMenu.addEventListener('click', event => {
      if (event.target.closest('a')) closeProfileMenu();
    });

    document.addEventListener(
      'click',
      event => {
        if (!profileMenu.classList.contains('hidden') && !event.target.closest('.nav-profile-wrap')) {
          closeProfileMenu();
        }
      },
      { signal }
    );

    document.addEventListener(
      'keydown',
      event => {
        if (event.key === 'Escape' && !profileMenu.classList.contains('hidden')) closeProfileMenu(true);
      },
      { signal }
    );
  }

  container.querySelector('#navTeacherLogout')?.addEventListener('click',async()=>{closeProfileMenu();try{await logoutTeacher();navigateTo('/auth');}catch(error){notify(error.message);}});
  container.querySelectorAll('.nav-mobile-overflow [data-mobile-logout]').forEach(button=>button.addEventListener('click',async()=>{try{await logoutTeacher();navigateTo('/auth');}catch(error){notify(error.message);}}));

  const mobileToggle = container.querySelector('#navMobileToggle');
  const drawer = container.querySelector('#mobileNavDrawer');
  if (mobileToggle && drawer) {
    mobileToggle.addEventListener('click', () => {
      const opening = drawer.classList.contains('hidden');
      drawer.classList.toggle('hidden', !opening);
      drawer.setAttribute('aria-hidden', String(!opening));
      drawer.toggleAttribute('inert', !opening);
      mobileToggle.setAttribute('aria-expanded', String(opening));
      mobileToggle.setAttribute('aria-label', opening ? 'Menyuni yopish' : 'Menyuni ochish');
    });
    drawer.addEventListener('click', event => {
      if (event.target.closest('a')) {
        drawer.classList.add('hidden');
        drawer.setAttribute('aria-hidden', 'true');
        drawer.setAttribute('inert', '');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    container.querySelectorAll('[data-mobile-logout]').forEach(button => button.addEventListener('click', async () => {
      drawer.classList.add('hidden'); drawer.setAttribute('aria-hidden', 'true'); drawer.setAttribute('inert', ''); mobileToggle.setAttribute('aria-expanded', 'false');
      try { await logoutTeacher(); navigateTo('/auth'); } catch (error) { notify(error.message); }
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !drawer.classList.contains('hidden')) {
        drawer.classList.add('hidden'); drawer.setAttribute('aria-hidden', 'true'); drawer.setAttribute('inert', ''); mobileToggle.setAttribute('aria-expanded', 'false'); mobileToggle.focus();
      }
    }, { signal });
    document.addEventListener('click', event => {
      if (!drawer.classList.contains('hidden') && !event.target.closest('.site-navbar-inner') && !event.target.closest('#mobileNavDrawer')) {
        drawer.classList.add('hidden'); drawer.setAttribute('aria-hidden', 'true'); mobileToggle.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('inert', '');
      }
    }, { signal });
  }
}

