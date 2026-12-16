import test from 'node:test';
import assert from 'node:assert/strict';
import {arithmeticQuiz} from '../src/data/quizzes/arithmetic.js';
import {lesson05} from '../src/data/lessons/lesson05.js';

test('all 30 supplied arithmetic questions preserve the supplied answer key and explanations',()=>{
 const key=['B','C','C','B','B','C','B','C','C','B','B','C','C','C','B','B','C','C','B','C','B','C','C','A','B','C','B','B','A','D'];
 assert.equal(arithmeticQuiz.length,30);
 assert.deepEqual(arithmeticQuiz.map(q=>'ABCD'[q.answer]),key);
 assert.equal(new Set(arithmeticQuiz.map(q=>q.id)).size,30);
 for(const question of arithmeticQuiz){assert.equal(question.options.length,4);assert.ok(question.question);assert.ok(question.explanation);}
 assert.equal(lesson05.quiz.length,36);
 assert.deepEqual(lesson05.quiz.slice(6),arithmeticQuiz);
});
