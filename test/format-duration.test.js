import assert from 'node:assert/strict';
import test from 'node:test';

import { formatDuration } from '../src/format-duration.js';

test('formats zero seconds', () => {
  assert.equal(formatDuration(0), '0s');
});

test('formats minutes and seconds', () => {
  assert.equal(formatDuration(65), '1m 5s');
});

test('formats hours, minutes, and seconds', () => {
  assert.equal(formatDuration(3661), '1h 1m 1s');
});

test('rejects negative and non-finite values', () => {
  for (const value of [-1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
    assert.throws(() => formatDuration(value), RangeError);
  }
});
