import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidEmail, wrapIndex } from './catalog.js';

test('isValidEmail validates realistic email formats', () => {
  assert.equal(isValidEmail('hello@foodily.com'), true);
  assert.equal(isValidEmail('  nick.smith@studio.co.uk  '), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
});

test('wrapIndex cycles forward and backward cleanly', () => {
  assert.equal(wrapIndex(0, -1, 3), 2);
  assert.equal(wrapIndex(2, 1, 3), 0);
  assert.equal(wrapIndex(1, 1, 3), 2);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

