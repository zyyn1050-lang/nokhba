import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeQuizResult } from '../src/services/quizResultValidation.js';

test('accepts a valid quiz result and normalizes numeric strings', () => {
  assert.deepEqual(sanitizeQuizResult({ score: '8', total: '10', weakTopics: ['الجبر'] }), {
    score: 8, total: 10, weakTopics: ['الجبر']
  });
});

test('rejects missing, non-integer, unsafe, and out-of-range scores', () => {
  for (const value of [
    null, {}, { score: null, total: 10 }, { score: '', total: 10 },
    { score: 1.5, total: 10 }, { score: 11, total: 10 },
    { score: -1, total: 10 }, { score: 0, total: 0 },
    { score: 1, total: 201 }, { score: Number.MAX_SAFE_INTEGER + 1, total: 10 }
  ]) assert.equal(sanitizeQuizResult(value), null);
});

test('trims, truncates, removes duplicate topics, and caps topic count', () => {
  const input = ['  الكسور  ', 'الكسور', 'س'.repeat(200), ...Array.from({length: 40}, (_, i) => `موضوع ${i}`)];
  const result = sanitizeQuizResult({ score: 2, total: 5, weakTopics: input });
  assert.equal(result.weakTopics.length, 30);
  assert.equal(result.weakTopics[0], 'الكسور');
  assert.equal(result.weakTopics[1].length, 120);
});

test('ignores non-string weak topics', () => {
  assert.deepEqual(sanitizeQuizResult({ score: 0, total: 1, weakTopics: [null, 2, 'علوم'] }).weakTopics, ['علوم']);
});
