import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { formatPrice } from '../src/transformData.js';

// example:bad
// Problem: four copies of the same test. Adding a case means copying a
// block and hoping you edit both the input and the title.
describe('formatPrice()', () => {
  it('formats zero', () => {
    assert.equal(formatPrice(0), '$0.00');
  });

  it('formats whole dollars', () => {
    assert.equal(formatPrice(500), '$5.00');
  });

  it('formats cents', () => {
    assert.equal(formatPrice(1999), '$19.99');
  });

  it('formats large amounts', () => {
    assert.equal(formatPrice(123456789), '$1234567.89');
  });
});
// example:end

// example:good
describe('formatPrice()', () => {
  it.each([
    { cents: 0, label: 'zero', expected: '$0.00' },
    { cents: 500, label: 'whole dollars', expected: '$5.00' },
    { cents: 1999, label: 'cents', expected: '$19.99' },
    { cents: 123456789, label: 'large amounts', expected: '$1234567.89' },
  ])('formats $label as $expected', ({ cents, expected }) => {
    assert.equal(formatPrice(cents), expected);
  });
});
// example:end
