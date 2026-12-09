const test = require('node:test');
const assert = require('node:assert/strict');
const { applyDiscount } = require('../src/discount');

test('applies 10% discount for total >= 1000', () => {
  assert.equal(applyDiscount(1000), 900);
  assert.equal(applyDiscount(2000), 1800);
});

test('boundary: 999 has no discount, 1000 does', () => {
  assert.equal(applyDiscount(999), 999);
  assert.equal(applyDiscount(1000), 900);
});

test('throws on invalid input', () => {
  assert.throws(() => applyDiscount('1000'), TypeError);
  assert.throws(() => applyDiscount(-1), RangeError);
  assert.throws(() => applyDiscount(NaN), TypeError);
});