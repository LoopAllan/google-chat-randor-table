'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { themeOfTextColor } = require('../src/colorTheme.js');

test('dark text means a light theme', () => {
  assert.equal(themeOfTextColor('rgb(31, 31, 31)'), 'light');
  assert.equal(themeOfTextColor('rgb(0, 0, 0)'), 'light');
});

test('light text means a dark theme', () => {
  assert.equal(themeOfTextColor('rgb(227, 227, 227)'), 'dark');
  assert.equal(themeOfTextColor('rgba(255, 255, 255, 0.87)'), 'dark');
});

test('reads the space-separated rgb syntax', () => {
  assert.equal(themeOfTextColor('rgb(232 234 237)'), 'dark');
});

test('weighs channels by perceived brightness, not their plain average', () => {
  // Pure green reads as light text, pure blue as dark, though both average 85.
  assert.equal(themeOfTextColor('rgb(0, 255, 0)'), 'dark');
  assert.equal(themeOfTextColor('rgb(0, 0, 255)'), 'light');
});

test('gives no theme for a color it cannot read', () => {
  assert.equal(themeOfTextColor(''), null);
  assert.equal(themeOfTextColor('oklch(0.7 0.1 200)'), null);
});
