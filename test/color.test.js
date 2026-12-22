import test from 'node:test';
import assert from 'node:assert/strict';
import { stringToColor, stringToHex } from '../dist/index.js';

test('strings use the stable version-1 color mapping', () => {
  assert.equal(stringToColor(''), '#1c9dc5');
  assert.equal(stringToColor('a'), '#0c292c');
  assert.equal(stringToColor('hello'), '#9f2cab');
});

test('UTF-8 colors have exactly six lower-case digits, with an optional CSS prefix', () => {
  for (const text of ['Apple', '東京', '🌈', 'café', 'ab\u0000c', 'x'.repeat(5000)]) {
    assert.match(stringToHex(text), /^[0-9a-f]{6}$/u);
    assert.equal(stringToColor(text), '#' + stringToHex(text));
    assert.equal(stringToColor(text), stringToColor(text));
  }
});

test('normalizes canonical Unicode equivalents while preserving case and whitespace', () => {
  assert.equal(stringToHex('café'), stringToHex('cafe\u0301'));
  assert.notEqual(stringToHex('name'), stringToHex('Name'));
  assert.notEqual(stringToHex('name'), stringToHex('name '));
});

test('rejects accidental non-string values', () => {
  assert.throws(() => stringToColor(42), TypeError);
});
