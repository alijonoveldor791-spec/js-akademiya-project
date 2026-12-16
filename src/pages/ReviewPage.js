import { revealContent } from '../lib/scroll.js';
import { escapeHTML as e } from '../components/lessonText.js';
import {
  requestAIReview,
  requestAIReexplanation,
  requestAIPractice,
  submitAIPractice,
  getServerProgress
} from '../services/authService.js';

const statusName = {
  mastered: 'O‘zlashtirildi',
  review: 'Takrorlash kerak',
  help: 'Takrorlash kerak — ustozdan yordam so‘rang'
};

export function mountReviewPage(container, { lessonId, attemptId }) {
  let destroyed = false,
    data = null,
    practice = null,
    busy = false,
    message = '',
    reexplained = {};
  const controller = new AbortController();
  const badge = id => statusName[data.mastery?.[id]?.status] || 'Yangi';
  const exhausted = id => (data.mastery?.[id]?.rounds || 0) >= 3 || data.mastery?.[id]?.status === 'mastered';

  function draw() {
    if (destroyed) return;
    if (!data) {
      container.innerHTML = `
        <main class="page-container">
          <section class="panel">
            <span class="learning-label">Natija tahlili</span>
            <h1>Tahlil va o‘zlashtirish</h1>
            <p role="status">${e(message || 'Tahlil tayyorlanmoqda…')}</p>
            <div class="ui-actions">
              ${busy ? '' : '<button class="ghost-button" data-reload>Qayta urinish</button>'}
              <a class="ghost-button" href="/learn/${e(lessonId)}" data-route="/learn/${e(lessonId)}">Darsga qaytish</a>
            </div>
          </section>
        </main>`;
      return;
    }

    const { attempt, review } = data;
    const bars = Object.entries(attempt.byTopic)
      .map(([id, t]) => {
        const percent = Math.round((t.correct / t.total) * 100);
        return `<div class="review-topic-row">
          <div>
            <span>${e(t.name)} · <span class="muted">${e(badge(id))}</span></span>
            <strong>${percent}%</strong>
          </div>
          <meter min="0" max="100" value="${percent}" aria-label="${e(t.name)}">${percent}%</meter>
        </div>`;
      })
      .join('');

    const cards = review.weakTopics
      .map(t => {
        const next = (data.reexplainRounds?.[t.topicId] || 0) + 1;
        const extra = reexplained[t.topicId];
        return `<article class="panel review-weak-card" data-topic="${e(t.topicId)}">
          <span class="learning-label">${e(badge(t.topicId))}</span>
          <h2>${e(t.topicName)}</h2>
          <p><strong>Nega adashgan bo‘lishingiz mumkin:</strong> ${e(t.whyWrong)}</p>
          <p>${e(t.explanation)}</p>
          <pre class="code-block"><code>${e(t.codeExample)}</code></pre>
          <p><strong>Qayta o‘qing:</strong> ${e(t.revisitSection)}</p>
          ${
            extra
              ? `<section class="sim-card">
                  <h3>Boshqa yondashuv · ${extra.round}-bosqich</h3>
                  <p>${e(extra.analogy)}</p>
                  <p>${e(extra.explanation)}</p>
                  <ol>${extra.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
                  <pre class="code-block"><code>${e(extra.codeExample)}</code></pre>
                </section>`
              : ''
          }
          <div class="review-actions">
            <button class="ghost-button" data-explain="${e(t.topicId)}" ${busy || next > 3 || exhausted(t.topicId) ? 'disabled' : ''}>Boshqacha tushuntir</button>
            <button class="primary-button" data-practice="${e(t.topicId)}" ${busy || exhausted(t.topicId) ? 'disabled' : ''}>Tushundim, tekshir</button>
          </div>
          ${
            data.mastery?.[t.topicId]?.rounds >= 3 && data.mastery[t.topicId].status !== 'mastered'
              ? '<p class="muted">Uch bosqich yakunlandi. Ustozdan yordam so‘rang.</p>'
              : ''
          }
        </article>`;
      })
      .join('');

    container.innerHTML = `
      <main class="page-container review-page">
        <header class="page-header">
          <div class="review-score-summary">
            <span class="review-score-big">${attempt.score}%</span>
            <span class="muted tabular-nums">${attempt.correct}/${attempt.total} to‘g‘ri javob</span>
          </div>
          <h1>Tahlil va o‘zlashtirish</h1>
          <p>${e(review.summary)}</p>
        </header>

        <section class="panel">
          <h2>Mavzular bo‘yicha natija</h2>
          ${bars}
        </section>

        <p role="status" aria-live="polite" class="review-message">${e(message)}</p>

        ${cards}

        <section class="panel">
          <h2>Kuchli tomonlar va keyingi qadam</h2>
          <p>${e(review.strengths)}</p>
          <p>${e(review.nextStep)}</p>
          <div class="ui-actions">
            <a class="ghost-button" href="/learn/${e(lessonId)}" data-route="/learn/${e(lessonId)}">← Darsga qaytish</a>
          </div>
        </section>

        ${practice ? practiceHTML() : ''}
        ${data.cached ? '<p class="muted">Saqlangan tahlil ko‘rsatildi.</p>' : ''}
      </main>`;
  }

  function practiceHTML() {
    return `<section class="panel review-practice" data-practice-window aria-label="Mustahkamlash mashqi">
      <h2>Mustahkamlash mashqi</h2>
      <p class="muted">Bu mashq rasmiy dars bahosiga ta’sir qilmaydi.</p>
      <form data-practice-form>
        ${practice.questions
          .map(
            (q, i) => `<fieldset>
              <legend>${i + 1}. ${e(q.question)}</legend>
              ${q.code ? `<pre class="code-block"><code>${e(q.code)}</code></pre>` : ''}
              ${q.options
                .map(
                  (option, j) =>
                    `<label class="quiz-option"><input required type="radio" name="${e(q.id)}" value="${j}"><span>${'ABCD'[j]}. ${e(option)}</span></label>`
                )
                .join('')}
            </fieldset>`
          )
          .join('')}
        <div class="ui-actions">
          <button class="primary-button" type="submit" ${busy ? 'disabled' : ''}>${busy ? 'Tekshirilmoqda…' : 'Javoblarni tekshirish'}</button>
          <button class="ghost-button" type="button" data-close-practice ${busy ? 'disabled' : ''}>Yopish</button>
        </div>
      </form>
    </section>`;
  }

  async function load() {
    busy = true;
    message = '';
    draw();
    try {
      if (!attemptId) {
        const state = await getServerProgress();
        attemptId = Object.values(state?.records?.[lessonId]?.tests || {}).sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0]?.attemptId;
      }
      if (!attemptId) throw Error('Avval shu dars testini topshiring.');
      const result = await requestAIReview(attemptId);
      if (result.attempt.lessonId !== lessonId) throw Error('Bu urinish boshqa darsga tegishli.');
      data = result;
    } catch (error) {
      message = error.message;
    } finally {
      busy = false;
      draw();
    }
  }

  container.addEventListener(
    'click',
    async event => {
      if (event.target.closest('[data-reload]')) return load();
      if (event.target.closest('[data-close-practice]')) {
        practice = null;
        draw();
        revealContent(container.querySelector('.review-message'));
        return;
      }
      const button = event.target.closest('[data-explain],[data-practice]');
      if (!button || busy) return;
      const topicId = button.dataset.explain || button.dataset.practice;
      busy = true;
      message = 'AI javobi tayyorlanmoqda…';
      draw();
      try {
        const id = button.dataset.explain || button.dataset.practice;
        if (button.dataset.explain) {
          const round = (data.reexplainRounds?.[id] || 0) + 1;
          const answer = await requestAIReexplanation(attemptId, id, round);
          reexplained[id] = answer;
          data.reexplainRounds ??= {};
          data.reexplainRounds[id] = round;
        } else {
          practice = await requestAIPractice(attemptId, [id]);
        }
        message = '';
      } catch (error) {
        message = error.message;
      } finally {
        busy = false;
        draw();
        const target = practice
          ? container.querySelector('[data-practice-window]')
          : [...container.querySelectorAll('[data-topic]')].find(card => card.dataset.topic === topicId);
        revealContent(target);
      }
    },
    { signal: controller.signal }
  );

  container.addEventListener(
    'submit',
    async event => {
      if (!event.target.matches('[data-practice-form]')) return;
      event.preventDefault();
      if (busy) return;
      const answers = Object.fromEntries([...new FormData(event.target)].map(([id, value]) => [id, Number(value)]));
      busy = true;
      event.target.querySelector('button').disabled = true;
      try {
        const result = await submitAIPractice(practice.deliveryId, answers);
        data.mastery = result.mastery;
        practice = null;
        message =
          `Mashq natijasi: ${result.result.score}%. ` +
          Object.values(result.result.statuses)
            .map(s => `${statusName[s.status]}.${s.nextRound ? ` Keyingi bosqich: ${s.nextRound}.` : ''}`)
            .join(' ');
      } catch (error) {
        message = error.message;
      } finally {
        busy = false;
        draw();
        revealContent(container.querySelector('.review-message'), { focus: true });
      }
    },
    { signal: controller.signal }
  );

  load();
  return {
    destroy() {
      destroyed = true;
      controller.abort();
    }
  };
}
