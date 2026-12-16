import { escapeHTML as e } from './LessonViewer.js';
import {currentUser,getLessonTest,submitLessonTest} from '../services/authService.js';
import {revealContent} from '../lib/scroll.js';
let testRenderRevision=0;
function renderApprovedTest(container,lesson,delivery,state,onChange){
 const renderVersion=testRenderRevision;
 const answers={};
 container.innerHTML=`<section class="panel"><div class="learning-label">${delivery.questions.length} SAVOL · MAVZULI TEST</div><h2>Bilimingizni tekshiring</h2><form id="approvedTestForm">${delivery.questions.map((question,index)=>`<fieldset><legend>${index+1}. ${e(question.question)}</legend>${question.code?`<pre class="code-block"><code>${e(question.code)}</code></pre>`:''}${question.options.map((option,j)=>`<label class="quiz-option"><input type="radio" name="${e(question.questionId)}" value="${j}" required><span>${e(option)}</span></label>`).join('')}</fieldset>`).join('')}<button class="primary-button" type="submit">Testni yakunlash</button><p class="quiz-summary" role="status"></p></form></section>`;
 container.querySelector('#approvedTestForm').onsubmit=async event=>{
  event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type=submit]'),data=new FormData(form);button.disabled=true;
  for(const question of delivery.questions)answers[question.questionId]=Number(data.get(question.questionId));
  try{const attempt=await submitLessonTest(lesson.id,delivery.deliveryId,answers);if(renderVersion!==testRenderRevision||!container.isConnected)return;const topics=Object.entries(attempt.byTopic).map(([id,value])=>`<li>${e(value.name)}: ${Math.round(value.correct/value.total*100)}% (${value.correct}/${value.total})</li>`).join('');
   container.innerHTML=`<section class="panel"><div class="learning-label">TEST NATIJASI</div><h2>${attempt.score}% · ${attempt.correct}/${attempt.total}</h2><p>Har bir mavzu bo‘yicha natijangiz:</p><ul>${topics}</ul>${attempt.wrong.length?`<details><summary>Xato javoblarni ko‘rish</summary>${attempt.wrong.map(item=>{const answer=attempt.answers[item.questionId];return `<article class="panel"><h3>${e(answer.topic.name)}</h3><p>${e(answer.question)}</p><p>Sizning javobingiz: ${e(item.chosen)}</p><p>To‘g‘ri javob: ${e(item.correct)}</p><p>${e(answer.explanation)}</p></article>`;}).join('')}</details>`:'<p>Barakalla, barcha savolga to‘g‘ri javob berdingiz.</p>'}<div class="ui-actions"><a class="primary-button" href="/review/${encodeURIComponent(lesson.id)}?attempt=${encodeURIComponent(attempt.attemptId)}" data-route="/review/${encodeURIComponent(lesson.id)}?attempt=${encodeURIComponent(attempt.attemptId)}">AI tahlilni ko‘rish</a><button class="ghost-button" type="button" data-test-retry>Qayta sinash</button></div></section>`;
   revealContent(container,{focus:true});
   container.querySelector('[data-test-retry]').onclick=()=>renderQuiz(container,lesson,state,onChange,{reveal:true});
  }catch(error){form.querySelector('.quiz-summary').textContent=error.message;button.disabled=false;}
 };
}

export function renderQuiz(container,lesson,state,onChange,{reveal=false}={}){
 const user=currentUser();if(user?.role!=='student'){
  container.innerHTML='<section class="panel"><div class="learning-label">BILIMNI TEKSHIRISH</div><h2>Test va natijalar</h2><p>Test topshirish va natijangizni saqlash uchun tizimga kiring.</p><a class="primary-button" href="/auth" data-route="/auth">Kirish</a></section>';return;
 }
 const revision=++testRenderRevision;container.innerHTML='<section class="panel"><p role="status">Tasdiqlangan test yuklanmoqda…</p></section>';
 if(reveal)revealContent(container);
 const topicFilter=new URLSearchParams(location.search).get('topics')?.split(',').filter(Boolean)||[];
 getLessonTest(lesson.id,topicFilter).then(delivery=>{
  if(revision!==testRenderRevision||!container.isConnected)return;
  if(delivery.available&&delivery.questions?.length)renderApprovedTest(container,lesson,delivery,state,onChange);else container.innerHTML='<section class="panel"><p>Bu dars uchun test hali tayyor emas.</p></section>';
  if(reveal)revealContent(container,{focus:true});
 }).catch(error=>{if(revision===testRenderRevision&&container.isConnected)container.innerHTML=`<section class="panel"><p role="alert">${e(error.message)}</p><button class="ghost-button" data-test-reload>Qayta urinish</button></section>`;container.querySelector('[data-test-reload]')?.addEventListener('click',()=>renderQuiz(container,lesson,state,onChange));});
}
