import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apiLanguage } from './language.ts';

test('plain English words are English', () => {
  assert.equal(apiLanguage('run'), 'english');
  assert.equal(apiLanguage('give up'), 'english');
});

test('English words with hyphens, apostrophes or dots are English', () => {
  assert.equal(apiLanguage('well-being'), 'english');
  assert.equal(apiLanguage("don't"), 'english');
  assert.equal(apiLanguage('e.g.'), 'english');
  assert.equal(apiLanguage('café'), 'english');
});

test('Malayalam words are Malayalam', () => {
  assert.equal(apiLanguage('ഓടുക'), 'malayalam');
  assert.equal(apiLanguage('അവൻ'), 'malayalam');
  assert.equal(apiLanguage('കല്‍പന'), 'malayalam');
});
