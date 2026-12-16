import {questionTopic} from '../src/data/topics.js';
export {questionTopic};

// Existing quizzes carry explicit topics when available. Otherwise group by
// assessment type, a deterministic migration that needs no model calls.
export function curriculumBank(lesson) {
 const questions=(lesson.quiz||[]).map((q,i)=>({...q,id:q.id||`q${i+1}`,topic:questionTopic(q,lesson),difficulty:q.difficulty||'easy',status:'approved'}));
 return {lessonId:lesson.id,version:`curriculum-${lesson.schemaVersion||1}`,topics:[...new Map(questions.map(q=>[q.topic.id,q.topic])).values()],questions};
}
