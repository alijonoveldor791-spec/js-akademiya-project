import { lessons } from '../../src/data/curriculum.js';

// Browser fixtures follow the existing authenticated test API; no real account is used.
export async function stubStudentSession(page) {
 // Keep this isolated fixture's initial state consistent before the async mock
 // session resolves on reload. Real account isolation is covered by auth tests.
 await page.addInitScript(() => {
  const account = localStorage.getItem('js-akademiya-progress-v1:user:browser-test');
  if (account) localStorage.setItem('js-akademiya-progress-v1', account);
 });
 let savedState = null;
 const attempts = [];
 await page.route('**/api/**', async route => {
  const request = route.request(), path = new URL(request.url()).pathname;
  let result = {};
  if (path === '/api/auth/session') result = { authenticated: true, profile: { id: 'browser-test', login: 'browser-test', name: 'Sinovchi', role: 'student', profile: { fullName: 'Sinovchi', avatar: '' } } };
  else if (path === '/api/auth/google/config') result = { enabled: false };
  else if (path === '/api/lesson-videos') result = { videos: {} };
  else if (path === '/api/progress') {
   if (request.method() === 'GET') result = { state: savedState };
   else {
    savedState = request.postDataJSON().state;
    for (const attempt of attempts) {
     const record = savedState.records[attempt.lessonId] ||= { practice: [], tests: {} };
     record.tests ||= {};
     record.tests[attempt.attemptId] = { score: attempt.score, at: attempt.at };
    }
    result = { saved: true };
   }
  } else if (/^\/api\/tests\/lesson-\d{2}(?:\/submit)?$/.test(path)) {
   const id = path.split('/')[3], lesson = lessons.find(item => item.id === id);
   if (path.endsWith('/submit')) {
    const selected = request.postDataJSON().answers, answers = {}, wrong = [];
    let correct = 0;
    lesson.quiz.forEach((question, index) => {
     const questionId = `q${index}`;
     answers[questionId] = { ...question, topic: question.topic || { id: 'lesson-topic', name: lesson.title } };
     if (selected[questionId] === question.answer) correct++;
     else wrong.push({ questionId, chosen: question.options[selected[questionId]], correct: question.options[question.answer] });
    });
    const attempt = { attemptId: `attempt-${attempts.length + 1}`, lessonId: id, at: new Date().toISOString(), score: Math.round(correct / lesson.quiz.length * 100), correct, total: lesson.quiz.length, byTopic: { lesson: { name: lesson.title, correct, total: lesson.quiz.length } }, answers, wrong };
    attempts.push(attempt);
    if (savedState?.records?.[id]) savedState.records[id].tests[attempt.attemptId] = { score: attempt.score, at: attempt.at };
    result = { attempt };
   } else result = { available: true, deliveryId: `${id}-delivery`, questions: lesson.quiz.map((question, index) => ({ questionId: `q${index}`, question: question.question, options: question.options, topic: question.topic, code: '' })) };
  }
  await route.fulfill({ json: result });
 });
 return { attempts };
}
