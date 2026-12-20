import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apiLanguage } from './language.ts';

test('plain English words are English', () => {
  assert.equal(apiLanguage('run'), 'en');
  assert.equal(apiLanguage('give up'), 'en');
});

test('English words with hyphens, apostrophes or dots are English', () => {
  assert.equal(apiLanguage('well-being'), 'en');
  assert.equal(apiLanguage("don't"), 'en');
  assert.equal(apiLanguage('e.g.'), 'en');
  assert.equal(apiLanguage('café'), 'en');
});

test('Malayalam words are Malayalam', () => {
  assert.equal(apiLanguage('ഓടുക'), 'ml');
  assert.equal(apiLanguage('അവൻ'), 'ml');
  assert.equal(apiLanguage('കല്‍പന'), 'ml');
});
