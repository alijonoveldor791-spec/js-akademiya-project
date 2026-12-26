import { weeks, getLesson } from '../../lib/course.js';
import { exercises } from '../../data/curriculum.js';

export function renderSidebarShell() {
  return `
    <aside class="sidebar" id="sidebar" aria-label="Kurs mundarijasi">
      <div class="sidebar-head">
        <strong>Kurs mundarijasi</strong>
        <button type="button" id="sidebarCloseBtn" class="icon-button sidebar-close-btn" aria-label="Mundarijani yopish">✕</button>
      </div>
      <div class="progress-card">
        <div class="between"><b>O‘quv natijangiz</b><span id="progressPercent">0%</span></div>
        <div class="progress-track"><div id="progressFill"></div></div>
        <span id="progressText">0 / 53 dars</span>
        <p id="globalExerciseProgress"></p>
      </div>
      <label class="search-label" for="search">Darslarni izlash</label>
      <input id="search" type="search" placeholder="Mavzuni qidiring..." autocomplete="off" />
      <nav id="nav" aria-label="Darslar mundarijasi"></nav>
      <div class="sidebar-footer">JavaScript amaliy mashqlari · 0-modul + 47 asosiy dars.</div>
    </aside>
  `;
}

export function renderSidebarNav({ navEl, currentLessonId, state, query }) {
  if (!navEl) return;
  const openWeeks = new Set([...navEl.querySelectorAll('details[open]')].map(el => el.dataset.week));
  navEl.replaceChildren();
  const normalizedQuery = (query || '').toLocaleLowerCase('uz').trim();

  weeks.forEach(week => {
    const matches = week.lessonIds
      .map(getLesson)
      .filter(item =>
        !normalizedQuery ||
        `${item.menuTitle || item.title} ${item.title} ${item.concept}`.toLocaleLowerCase('uz').includes(normalizedQuery)
      );
    if (!matches.length) return;

    const section = document.createElement('details');
    section.className = 'week-group';
    section.dataset.week = String(week.number);
    section.open = Boolean(normalizedQuery) || week.lessonIds.includes(currentLessonId) || openWeeks.has(String(week.number));

    const heading = document.createElement('summary');
    const doneInWeek = week.lessonIds.filter(id => state.completed.includes(id)).length;
    heading.textContent = `${week.number === 0 ? '0-modul' : week.number + '-hafta'} · ${week.title} · ${doneInWeek}/${week.lessonIds.length}`;
    section.append(heading);

    for (const item of matches) {
      const link = document.createElement('a');
      link.href = `/learn/${item.id}?tab=lesson`;
      link.dataset.route = `/learn/${item.id}?tab=lesson`;
      const done = state.completed.includes(item.id);
      link.className = 'nav-lesson' + (item.id === currentLessonId ? ' selected' : '') + (done ? ' completed' : ' pending');
      if (item.id === currentLessonId) link.setAttribute('aria-current', 'page');
      link.setAttribute('aria-label', `${item.menuTitle || item.title}: ${item.id === currentLessonId ? 'Joriy dars' : done ? 'Tugallangan' : 'Boshlanmagan'}`);
      const number = document.createElement('span');
      number.className = 'lesson-number';
      number.textContent = String(item.displayNumber ?? item.number).padStart(2, '0');
      const text = document.createElement('span');
      text.className = 'lesson-menu-title';
      text.textContent = item.menuTitle || item.title;
      link.title = text.textContent;
      const check = document.createElement('span');
      check.className = 'done-mark';
      check.textContent = done ? '\u2713' : item.id === currentLessonId ? '\u25cf' : '\u25cb';
      link.append(number, text, check);
      section.append(link);
    }
    navEl.append(section);
  });

  if (!navEl.children.length) {
    const p = document.createElement('p');
    p.className = 'muted';
    p.textContent = 'Mos dars topilmadi.';
    navEl.append(p);
  }
}

export function updateSidebarProgress({ state, totalLessons }) {
  const count = state.completed.length;
  const pctEl = document.getElementById('progressPercent');
  const fillEl = document.getElementById('progressFill');
  const textEl = document.getElementById('progressText');
  const exEl = document.getElementById('globalExerciseProgress');
  if (pctEl) pctEl.textContent = `${Math.round((count / totalLessons) * 100)}%`;
  if (fillEl) fillEl.style.width = `${(count / totalLessons) * 100}%`;
  if (textEl) textEl.textContent = `${count} / ${totalLessons} dars`;
  if (exEl) {
    const solved = exercises.filter(x => state.exerciseResults[x.id]?.passed).length;
    exEl.textContent = `${solved}/${exercises.length} masala yechilgan`;
  }
}
