import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp01, readingProgress, activeChapter } from '../src/lib/scrollMath.ts';

test('reading progress clamps elastic scroll and reaches both ends', () => {
  assert.equal(readingProgress(0, 3000, 1000), 0);
  assert.equal(readingProgress(1000, 3000, 1000), 0.5);
  assert.equal(readingProgress(2000, 3000, 1000), 1);
  assert.equal(readingProgress(-80, 3000, 1000), 0);
  assert.equal(readingProgress(2400, 3000, 1000), 1);
  assert.equal(readingProgress(0, 900, 1000), 0);
  assert.equal(clamp01(NaN), 0);
});

test('chapter selection chooses the latest reached section, not a future section', () => {
  assert.equal(activeChapter([0, 900, 1400], 320), 0);
  assert.equal(activeChapter([-900, 0, 500], 320), 1);
  assert.equal(activeChapter([-1800, -900, 0], 320), 2);
  assert.equal(activeChapter([Infinity, Infinity], 320), 0);
});
