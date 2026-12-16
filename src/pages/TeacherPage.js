import { lessons } from '../data/curriculum.js';
import { escapeHTML as e } from '../components/lessonText.js';
import {
  loadTeacherSession,
  logoutTeacher,
  videoIndex,
  uploadLessonVideo,
  adminTestBank,
  updateAdminTest,
  adminAIStats
} from '../services/authService.js';
import { downloadMaterial, downloadIcon } from '../services/materialExport.js';
import { navigateTo } from '../lib/router.js';

export function mountTeacherPage(container, { notify }) {
  let destroyed = false,
    upload = null,
    selected = null,
    videos = {},
    query = '',
    testBanks = [],
    renderTestQuestions = () => {};
  const controller = new AbortController(),
    signal = controller.signal;
  container.innerHTML = '<main class="teacher-page"><p role="status">O‘qituvchi profili yuklanmoqda…</p></main>';

  const downloadButtons = (id, kind) =>
    `<label class="material-format-label">Format <select class="material-format-select" data-format-for="${id}" aria-label="${id} darslik formatini tanlang"><option value="pdf">PDF</option><option value="html">HTML</option><option value="docx">Word (DOCX)</option></select></label><button type="button" class="ghost-button material-download" data-download="${id}" data-kind="${kind}">${downloadIcon}<span>Yuklab olish</span></button>`;

  function drawRows() {
    const rows = lessons.filter(lesson => (lesson.title + ' ' + lesson.number).toLocaleLowerCase('uz').includes(query));
    container.querySelector('#teacherLessonList').innerHTML =
      rows
        .map(
          lesson => `<article class="teacher-lesson-row" data-lesson="${lesson.id}">
            <div>
              <span class="learning-label">${e(String(lesson.number).padStart(2, '0'))}</span>
              <h3>${e(lesson.title)}</h3>
              <p class="muted teacher-video-status">${videos[lesson.id] ? `Video: ${e(videos[lesson.id].name)}` : 'Video hali qo‘shilmagan'}</p>
              <div class="teacher-upload-progress hidden" role="status"></div>
            </div>
            <div class="teacher-row-actions">
              <button type="button" class="ghost-button" data-upload="${lesson.id}" ${upload ? 'disabled' : ''}>${videos[lesson.id] ? 'Videoni almashtirish' : 'Video yuklash'}</button>
              <a class="ghost-button" href="/learn/${lesson.id}?tab=video" data-route="/learn/${lesson.id}?tab=video">Darsni ochish</a>
              <div class="teacher-download-group"><span>To‘liq to‘plam</span>${downloadButtons(lesson.id, 'bundle')}</div>
            </div>
          </article>`
        )
        .join('') || '<p class="muted">Mos dars topilmadi.</p>';
  }

  async function drawDashboard(profile) {
    try {
      videos = await videoIndex();
    } catch (error) {
      notify(error.message);
    }
    try {
      testBanks = await adminTestBank();
    } catch (error) {
      notify(error.message);
    }
    if (destroyed) return;

    const uploadedCount = Object.keys(videos || {}).length;
    const totalQuestions = testBanks.reduce((sum, b) => sum + (b.questions?.length || 0), 0);

    container.innerHTML = `
      <main class="teacher-page">
        <header class="teacher-heading">
          <div>
            <span class="learning-label">O‘qituvchi kabineti</span>
            <h1>${e(profile.name)}</h1>
            <p class="muted">Login: ${e(profile.login)} · O‘qituvchi</p>
          </div>
          <button type="button" class="ghost-button" id="teacherLogout">Hisobdan chiqish</button>
        </header>

        <section class="teacher-summary-strip" aria-label="Qisqacha holat">
          <div class="teacher-summary-item">
            <span>Jami darslar</span>
            <strong>${lessons.length} ta</strong>
          </div>
          <div class="teacher-summary-item">
            <span>Yuklangan videolar</span>
            <strong>${uploadedCount} ta</strong>
          </div>
          <div class="teacher-summary-item">
            <span>Test bankidagi savollar</span>
            <strong>${totalQuestions} ta</strong>
          </div>
        </section>

        <section class="panel">
          <h2>Dars materiallari</h2>
          <p class="muted">Har bir darsga MP4, WebM yoki OGG video yuklang (1 GB gacha) yoki darslik to‘plamini yuklab oling.</p>
          <label class="teacher-search">Darsni qidirish<input id="teacherLessonSearch" type="search" placeholder="Mavzu nomi yoki raqami…"></label>
          <input id="teacherVideoFile" type="file" accept="video/mp4,video/webm,video/ogg,.mp4,.webm,.ogg" hidden>
          <div id="teacherLessonList"></div>
        </section>

        <section class="panel">
          <h2>DTM test bankini ko‘rib chiqish</h2>
          <p class="muted">Faqat tasdiqlangan savollar o‘quvchiga ko‘rinadi.</p>
          <label class="teacher-filter-label">Dars
            <select id="teacherTestLesson">${testBanks.map(bank => `<option value="${e(bank.lessonId)}">${e(lessons.find(item => item.id === bank.lessonId)?.title || bank.lessonId)}</option>`).join('')}</select>
          </label>
          <div id="teacherTestQuestions"></div>
          ${testBanks.length ? '' : '<p class="muted">Test banklari hali yaratilmagan. <code>npm run tests:generate</code> buyrug‘ini bajaring.</p>'}
        </section>
      </main>`;

    renderTestQuestions = () => {
      const lessonId = container.querySelector('#teacherTestLesson')?.value;
      const bank = testBanks.find(item => item.lessonId === lessonId);
      const target = container.querySelector('#teacherTestQuestions');
      if (!target) return;
      target.innerHTML =
        (bank?.questions || [])
          .map(
            question => `<article class="teacher-review-question" data-test-question="${e(question.id)}">
              <div class="teacher-review-meta">
                <strong>${e(question.topic.name)} · ${e(question.difficulty)}</strong>
                <span class="ui-badge ${question.status === 'approved' ? 'ui-badge-planned' : ''}">${e(question.status)}</span>
              </div>
              <label>Savol matni<textarea data-question-text rows="3">${e(question.question)}</textarea></label>
              <p class="muted" style="margin:0">To‘g‘ri javob: ${e(question.options[question.answer])}</p>
              <div class="teacher-row-actions" style="justify-content:flex-start">
                <button type="button" class="ghost-button" data-test-action="edit" data-question-id="${e(question.id)}">Tahrirni saqlash</button>
                <button type="button" class="primary-button" data-test-action="approve" data-question-id="${e(question.id)}">Tasdiqlash</button>
                <button type="button" class="ghost-button" data-test-action="reject" data-question-id="${e(question.id)}">Rad etish</button>
              </div>
            </article>`
          )
          .join('') || '<p class="muted">Bu darsda savollar yo‘q.</p>';
    };

    container.querySelector('#teacherTestLesson')?.addEventListener('change', renderTestQuestions);
    renderTestQuestions();

    container.querySelector('#teacherLessonSearch').oninput = event => {
      query = event.target.value.toLocaleLowerCase('uz').trim();
      drawRows();
    };
    container.querySelector('#teacherLogout').onclick = async () => {
      await logoutTeacher();
      if (!destroyed) navigateTo('/auth');
    };
    container.querySelector('#teacherVideoFile').onchange = async event => {
      const file = event.target.files[0];
      if (!file || !selected) return;
      const id = selected;
      if (file.size > 1024 * 1024 * 1024) {
        notify('Video hajmi 1 GB dan oshmasin.');
        event.target.value = '';
        return;
      }
      const row = container.querySelector(`[data-lesson="${id}"]`);
      const progress = row?.querySelector('.teacher-upload-progress');
      if (progress) {
        progress.classList.remove('hidden');
        progress.textContent = 'Video yuklanmoqda: 0%';
      }
      container.querySelectorAll('[data-upload]').forEach(button => (button.disabled = true));
      upload = uploadLessonVideo(id, file, value => {
        if (progress) progress.textContent = `Video yuklanmoqda: ${value}%`;
      });
      try {
        videos[id] = await upload.promise;
        if (!destroyed) notify('Video darsga qo‘shildi.');
      } catch (error) {
        if (!destroyed) notify(error.message);
      } finally {
        upload = null;
        if (!destroyed) {
          event.target.value = '';
          drawRows();
        }
      }
    };
    drawRows();

    const statsPanel = document.createElement('section');
    statsPanel.className = 'panel';
    statsPanel.innerHTML = '<h2>Ko‘pchilik qiynalayotgan mavzular</h2><p class="muted" role="status">Statistika yuklanmoqda…</p>';
    container.querySelector('main').append(statsPanel);
    try {
      const topics = await adminAIStats();
      if (!destroyed) {
        statsPanel.innerHTML = `<h2>Ko‘pchilik qiynalayotgan mavzular</h2><p class="muted">Har bir o‘quvchining eng so‘nggi urinishidan hisoblanadi.</p>${
          topics.length
            ? `<ul class="teacher-stats-list">${topics
                .map(
                  t =>
                    `<li><span>${e(lessons.find(l => l.id === t.lessonId)?.title || t.lessonId)} · <strong>${e(t.name)}</strong></span><span class="tabular-nums">${t.percent}% to‘g‘ri · ${t.weakStudents}/${t.students} o‘quvchi qiynalgan</span></li>`
                )
                .join('')}</ul>`
            : '<p class="muted">Hali natijalar yo‘q.</p>'
        }`;
      }
    } catch (error) {
      if (!destroyed) statsPanel.querySelector('p').textContent = error.message;
    }
  }

  container.addEventListener(
    'click',
    async event => {
      const uploadButton = event.target.closest('[data-upload]');
      if (uploadButton && !upload) {
        selected = uploadButton.dataset.upload;
        container.querySelector('#teacherVideoFile').click();
      }
      const reviewButton = event.target.closest('[data-test-action]');
      if (reviewButton) {
        const bank = testBanks.find(item => item.lessonId === container.querySelector('#teacherTestLesson').value);
        const question = bank?.questions.find(item => item.id === reviewButton.dataset.questionId);
        const article = reviewButton.closest('[data-test-question]');
        if (!question) return;
        reviewButton.disabled = true;
        try {
          const next = { ...question, question: article.querySelector('[data-question-text]').value };
          await updateAdminTest(bank.lessonId, question.id, reviewButton.dataset.testAction, next);
          testBanks = await adminTestBank();
          renderTestQuestions();
          notify('Test savoli yangilandi.');
        } catch (error) {
          notify(error.message);
        } finally {
          if (reviewButton.isConnected) reviewButton.disabled = false;
        }
      }
      const button = event.target.closest('[data-download]');
      if (button) {
        button.disabled = true;
        try {
          const format = container.querySelector(`[data-format-for="${button.dataset.download}"]`).value;
          await downloadMaterial(button.dataset.download, button.dataset.kind, format);
          notify('Fayl tayyor.');
        } catch (error) {
          notify(error.message);
        } finally {
          if (button.isConnected) button.disabled = false;
        }
      }
    },
    { signal }
  );

  loadTeacherSession()
    .then(profile => {
      if (destroyed) return;
      if (!profile) navigateTo('/auth');
      else if (profile.role === 'admin') drawDashboard(profile);
      else
        container.innerHTML =
          '<main class="teacher-page"><section class="panel"><h1>403 - Ruxsat yo‘q</h1><p>Bu sahifa faqat ustozlar uchun.</p><a class="ghost-button" href="/dashboard" data-route="/dashboard">O‘quv paneliga qaytish</a></section></main>';
    })
    .catch(() => {
      if (!destroyed) navigateTo('/auth');
    });

  return {
    destroy() {
      destroyed = true;
      controller.abort();
      upload?.abort();
    }
  };
}
