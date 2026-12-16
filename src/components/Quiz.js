import { escapeHTML as e } from './LessonViewer.js';
import { formatInlineJS as f } from './lessonText.js';
import { recordFor } from '../services/progressService.js';
import {currentUser,getLessonTest,submitLessonTest} from '../services/authService.js';
function renderLegacyQuiz(container, lesson, state, onChange) {
    if (!Array.isArray(lesson.quiz) || !lesson.quiz.length) {
        container.replaceChildren();
        return;
    }
    const record = recordFor(state, lesson.id);
    const count=lesson.quiz.length;
    const extendedQuiz=['lesson-04','lesson-05','lesson-06','lesson-07'].includes(lesson.id);
    container.innerHTML = `<section class="panel"><div class="learning-label">${count} SAVOL · O‘ZINGIZNI SINANG</div><h2>${extendedQuiz?'Bilimni tekshirish':'Mini-test'}</h2><form>${lesson.quiz.map((q, i) => `<fieldset><legend>${i + 1}. ${e(q.type)} — ${f(q.question)}</legend>${q.options.map((option, j) => `<label class="quiz-option"><input type="radio" name="q${i}" value="${j}" required ${record.quiz?.answers?.[i] === j ? 'checked' : ''}><span>${f(option)}</span></label>`).join('')}<div data-feedback="${i}"></div></fieldset>`).join('')}<button class="primary-button">Javoblarni tekshirish</button></form>${extendedQuiz?'<button type="button" class="ghost-button quiz-retry hidden">Testni qayta ishlash</button>':''}<p class="quiz-summary" role="status"></p></section>`;
    if(lesson.id==='lesson-04'){
        container.querySelector('h2').insertAdjacentHTML('afterend','<h3>Bilimingni mustaqil tekshir</h3><p>Savollarga javob berishda yuqoridagi ma’lumotlarga qaramaslikka harakat qil. Xato javob bergan bo‘lsang, izohni o‘qib, tegishli mavzuni qayta o‘rgan.</p><p class="learning-label">Yakuniy nazorat: <span class="lesson04-quiz-score">0/12</span></p>');
    }
    const feedback = result => {
        const scoreBadge=container.querySelector('.lesson04-quiz-score');
        if(scoreBadge)scoreBadge.textContent=`${result.score}/${count}`;
        container.querySelector('.quiz-retry')?.classList.remove('hidden');
        lesson.quiz.forEach((q, i) => { const el = container.querySelector(`[data-feedback="${i}"]`); el.className = result.answers[i] === q.answer ? 'correct' : 'incorrect'; el.innerHTML = f((result.answers[i] === q.answer ? 'To‘g‘ri. ' : 'Xato. ') + q.explanation); });
        container.querySelector('.quiz-summary').textContent = `${result.score}/${count} — ${Math.round(result.score/count*100)}%. ${lesson.id==='lesson-04'?`To‘g‘ri: ${result.score}. Noto‘g‘ri: ${count-result.score}. `:''}${result.score >= Math.ceil(count*0.8) ? 'Yaxshi natija. Amaliy mashqlarni yakunlang.' : 'Xato savollar izohini o‘qing va mavzuni qayta sinang.'}`;
    };
    if (record.quiz?.answers?.length === count) feedback(record.quiz);
    const retry=container.querySelector('.quiz-retry');
    if(retry)retry.onclick=()=>{record.quiz=null;onChange();renderQuiz(container,lesson,state,onChange);};
    container.querySelector('form').onsubmit = event => {
        event.preventDefault(); const data = new FormData(event.currentTarget); const answers = lesson.quiz.map((_, i) => Number(data.get('q' + i))); const score = answers.filter((a, i) => a === lesson.quiz[i].answer).length;
        record.quiz = { answers, score, at: new Date().toISOString() }; record.attempts = (Number(record.attempts) || 0) + 1;
        record.quizHistory = [...(Array.isArray(record.quizHistory) ? record.quizHistory : []).slice(-19), { score, wrong: count - score, at: record.quiz.at }];
        feedback(record.quiz); onChange();
    };
}

let testRenderRevision=0;
function renderApprovedTest(container,lesson,delivery){
 const answers={};
 container.innerHTML=`<section class="panel"><div class="learning-label">${delivery.questions.length} SAVOL · MAVZULI TEST</div><h2>Bilimingizni tekshiring</h2><form id="approvedTestForm">${delivery.questions.map((question,index)=>`<fieldset><legend>${index+1}. ${e(question.question)}</legend>${question.code?`<pre class="code-block"><code>${e(question.code)}</code></pre>`:''}${question.options.map((option,j)=>`<label class="quiz-option"><input type="radio" name="${e(question.questionId)}" value="${j}" required><span>${e(option)}</span></label>`).join('')}</fieldset>`).join('')}<button class="primary-button" type="submit">Testni yakunlash</button><p class="quiz-summary" role="status"></p></form></section>`;
 container.querySelector('#approvedTestForm').onsubmit=async event=>{
  event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type=submit]'),data=new FormData(form);button.disabled=true;
  for(const question of delivery.questions)answers[question.questionId]=Number(data.get(question.questionId));
  try{const attempt=await submitLessonTest(lesson.id,delivery.deliveryId,answers);const topics=Object.entries(attempt.byTopic).map(([id,value])=>`<li>${e(value.name)}: ${Math.round(value.correct/value.total*100)}% (${value.correct}/${value.total})</li>`).join('');
   container.innerHTML=`<section class="panel"><div class="learning-label">TEST NATIJASI</div><h2>${attempt.score}% · ${attempt.correct}/${attempt.total}</h2><p>Har bir mavzu bo‘yicha natijangiz:</p><ul>${topics}</ul>${attempt.wrong.length?`<details><summary>Xato javoblarni ko‘rish</summary>${attempt.wrong.map(id=>{const answer=attempt.answers[id];return `<article class="panel"><h3>${e(answer.topic.name)}</h3><p>${e(answer.question)}</p><p>Sizning javobingiz: ${e(answer.selectedText)}</p><p>To‘g‘ri javob: ${e(answer.correctText)}</p><p>${e(answer.explanation)}</p></article>`;}).join('')}</details>`:'<p>Barakalla, barcha savolga to‘g‘ri javob berdingiz.</p>'}<a class="primary-button" href="/review/${encodeURIComponent(lesson.id)}?attempt=${encodeURIComponent(attempt.attemptId)}" data-route="/review/${encodeURIComponent(lesson.id)}?attempt=${encodeURIComponent(attempt.attemptId)}">AI tahlilni ko‘rish</a><button class="ghost-button" type="button" data-test-retry>Qayta sinash</button></section>`;
   container.querySelector('[data-test-retry]').onclick=()=>renderQuiz(container,lesson,state,onChange);
  }catch(error){form.querySelector('.quiz-summary').textContent=error.message;button.disabled=false;}
 };
}

export function renderQuiz(container,lesson,state,onChange){
 const user=currentUser();if(user?.role!=='student'){
  container.innerHTML='<section class="panel"><div class="learning-label">BILIMNI TEKSHIRISH</div><h2>Test va natijalar</h2><p>Test topshirish va natijangizni saqlash uchun tizimga kiring.</p><a class="primary-button" href="/auth" data-route="/auth">Kirish</a></section>';return;
 }
 const revision=++testRenderRevision;container.innerHTML='<section class="panel"><p role="status">Tasdiqlangan test yuklanmoqda…</p></section>';
 const topicFilter=new URLSearchParams(location.search).get('topics')?.split(',').filter(Boolean)||[];
 getLessonTest(lesson.id,topicFilter).then(delivery=>{
  if(revision!==testRenderRevision||!container.isConnected)return;
  if(delivery.available&&delivery.questions?.length)renderApprovedTest(container,lesson,delivery);else renderLegacyQuiz(container,lesson,state,onChange);
 }).catch(()=>{if(revision===testRenderRevision&&container.isConnected)renderLegacyQuiz(container,lesson,state,onChange);});
}
