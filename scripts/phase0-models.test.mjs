import test from 'node:test';
import assert from 'node:assert/strict';
import { computerInitial, computerNext, programTrace, requestResult, quizIssues, gradeQuiz, parseQuizQuestions } from '../src/lib/learning/models.ts';

test('computer preserves saved data across simulated power loss and reset', () => {
  let state = computerNext(computerInitial(), 'open');
  assert.equal(state.draft, 'Hello Ingenium');
  state = computerNext(state, 'edit');
  assert.equal(state.saved, 'Hello Ingenium');
  assert.equal(state.draft, 'Hello Ingenium Club');
  state = computerNext(state, 'power');
  assert.equal(state.draft, null);
  state = computerNext(state, 'open');
  assert.equal(state.draft, 'Hello Ingenium');
  state = computerNext(computerNext(state, 'edit'), 'save');
  assert.equal(computerNext(state, 'power').saved, 'Hello Ingenium Club');
  assert.deepEqual(computerNext(state, 'reset'), computerInitial());
});
test('discard does not save, and editing a closed file has no effect', () => {
  const closed = computerInitial();
  assert.deepEqual(computerNext(closed, 'edit'), closed);
  const edited = computerNext(computerNext(closed, 'open'), 'edit');
  const discarded = computerNext(edited, 'discard');
  assert.equal(discarded.saved, closed.saved);
  assert.equal(discarded.draft, null);
});
test('program trace has deterministic states and error', () => {
  assert.equal(programTrace('normal', 0).value, null);
  assert.equal(programTrace('normal', 2).value, 5);
  assert.equal(programTrace('normal', 2).output, null);
  assert.equal(programTrace('normal', 3).output, '5');
  assert.equal(programTrace('normal', 100).step, 3);
  assert.equal(programTrace('typo', 2).error, true);
});
test('localhost distinguishes connection failure from HTTP statuses', () => {
  assert.equal(requestResult(false, 3000, '/').kind, 'connection');
  assert.equal(requestResult(true, 3001, '/').kind, 'connection');
  assert.equal(requestResult(true, 3000, '/missing').label, '404 Not Found');
  assert.equal(requestResult(true, 3000, '/').label, '200 OK');
});
const questions = Array.from({length: 6}, (_, index) => ({id: 'q' + index, prompt: 'Test', options: [{id:'a',label:'A'},{id:'b',label:'B'}], answerId:'a', explanation:'Test answer'}));
test('quiz validates question IDs, options and keys', () => {
  assert.deepEqual(quizIssues(questions), []);
  assert.ok(quizIssues([...questions, questions[0]]).length);
  assert.ok(quizIssues([{...questions[0], answerId:'c'}]).length);
  assert.ok(quizIssues([]).length);
});
test('quiz requires all answers and uses a rounded-up, non-blocking 80% target', () => {
  assert.equal(gradeQuiz(questions, {}).complete, false);
  assert.equal(gradeQuiz(questions, {q0:'invalid'}).complete, false);
  const answers = Object.fromEntries(questions.map((q,i) => [q.id, i === 0 ? 'b' : 'a']));
  assert.deepEqual(gradeQuiz(questions, answers), {complete:true, correct:5, needed:5, total:6, mastered:true});
  assert.equal(gradeQuiz(questions, {...answers, q1:'b'}).mastered, false);
});

test('quiz literal JSON decoder rejects missing, malformed and unsafe data', () => {
  assert.deepEqual(parseQuizQuestions(JSON.stringify(questions)), questions);
  for (const input of [
    undefined, null, questions, '', '{', 'null', '{}', '[]',
    '[null]', '[{}]', '[{"id":1}]',
    JSON.stringify([{...questions[0], options:null}]),
    JSON.stringify([{...questions[0], options:[null]}]),
    JSON.stringify([{...questions[0], answerId:'missing'}]),
    JSON.stringify([questions[0], questions[0]]),
    JSON.stringify([{...questions[0], reviewHref:'javascript:alert(1)'}]),
    JSON.stringify([{...questions[0], reviewHref:'//example.com'}]),
  ]) assert.equal(parseQuizQuestions(input), null);
  const local = [{...questions[0], reviewHref:'/tutorials/computing-fundamentals'}];
  assert.deepEqual(parseQuizQuestions(JSON.stringify(local)), local);
});
