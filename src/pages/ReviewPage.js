import {escapeHTML as e} from '../components/lessonText.js';
import {requestAIReview} from '../services/authService.js';
import {navigateTo} from '../lib/router.js';

export function mountReviewPage(container,{lessonId,attemptId,notify}){
 let destroyed=false,controller=new AbortController();
 container.innerHTML='<main class="page-container"><section class="panel"><p role="status">AI tahlil tayyorlanmoqda…</p></section></main>';
 if(!attemptId){container.innerHTML='<main class="page-container"><section class="panel"><h1>Urinish topilmadi</h1><p>Test natijasi uchun testni qaytadan topshiring.</p><a href="/learn/'+e(lessonId)+'" data-route="/learn/'+e(lessonId)+'">Darsga qaytish</a></section></main>';return {destroy(){destroyed=true;controller.abort();}};}
 requestAIReview(attemptId).then(({review,attempt,cached})=>{
  if(destroyed)return;const bars=Object.entries(attempt.byTopic).map(([id,value])=>{const pct=Math.round(value.correct/value.total*100);return `<div class="review-topic-row"><div><span>${e(value.name)}</span><strong>${pct}%</strong></div><div class="review-meter"><i style="width:${pct}%"></i></div></div>`;}).join('');
  const weak=(review.weakTopics||[]).map(topic=>`<article class="panel review-weak-card"><span class="learning-label">QAYTA KO‘RIB CHIQING</span><h3>${e(topic.topicName)}</h3><p><strong>Nega adashgan bo‘lishingiz mumkin:</strong> ${e(topic.whyWrong)}</p><p>${e(topic.explanation)}</p><pre class="code-block"><code>${e(topic.codeExample)}</code></pre><p><strong>O‘zingizni tekshiring:</strong> ${e(topic.selfCheck)}</p><p><strong>Qayta o‘qing:</strong> ${e(topic.revisitSection)}</p></article>`).join('');
  const topics=Object.keys(attempt.byTopic).filter(id=>attempt.byTopic[id].correct/attempt.byTopic[id].total*100<70);
  const retry=`/learn/${encodeURIComponent(lessonId)}?tab=quiz${topics.length?'&topics='+encodeURIComponent(topics.join(',')):''}`;
  container.innerHTML=`<main class="page-container review-page"><header class="page-header"><div><span class="learning-label">${attempt.score}% · ${attempt.correct}/${attempt.total}</span><h1>Dars bo‘yicha AI tahlil</h1><p>${e(review.summary)}</p></div></header><section class="panel"><h2>Mavzular bo‘yicha natija</h2><div class="review-chart">${bars}</div></section>${weak}<section class="panel"><h2>Kuchli tomonlar</h2><p>${e(review.strengths||'Natijangizdagi to‘g‘ri javoblarni davom ettiring.')}</p><h2>Keyingi qadam</h2><p>${e(review.nextStep)}</p><a class="primary-button" href="${e(retry)}" data-route="${e(retry)}">Qayta sinash</a></section>${cached?'<p class="muted">Saqlangan tahlil ko‘rsatildi.</p>':''}</main>`;
  container.querySelector('a[data-route]')?.addEventListener('click',event=>{event.preventDefault();navigateTo(retry);},{signal:controller.signal});
 }).catch(error=>{if(!destroyed){container.innerHTML=`<main class="page-container"><section class="panel"><h1>Tahlil hozircha tayyor emas</h1><p>${e(error.message)}</p><button type="button" class="ghost-button" data-review-retry>Qayta urinish</button></section></main>`;container.querySelector('[data-review-retry]').onclick=()=>{if(!destroyed)mountReviewPage(container,{lessonId,attemptId,notify});};}});
 return {destroy(){destroyed=true;controller.abort();}};
}
