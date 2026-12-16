import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanRun, checkRun, maxScore } from '../api/game.js';

test('a run needs a score and a turn count', () => {
  assert.deepEqual(cleanRun({ score: 4, turns: 6 }), { score: 4, turns: 6 });
  assert.equal(cleanRun({ score: 4 }), null);
  assert.equal(cleanRun({ score: -1, turns: 2 }), null);
});

test('a fair run passes', () => {
  assert.equal(checkRun({ score: 12, turns: 30 }, 40), null);
});

test('scores faster than the snake can move are refused', () => {
  assert.equal(checkRun({ score: 50, turns: 10 }, 5), 'score');
  assert.ok(maxScore(60) <= 17 * 17 - 3);
});

test('runs that are too short or turn too fast are refused', () => {
  assert.equal(checkRun({ score: 0, turns: 0 }, 0.4), 'too-short');
  assert.equal(checkRun({ score: 3, turns: 900 }, 10), 'turns-high');
});