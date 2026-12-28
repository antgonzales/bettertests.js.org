---
title: Use test.each for tables
order: 6
---

Write repeated cases as a table, with one row for each input. It is tempting to
copy a test each time a new input appears, but every copy repeats the assertion
and every new case means another block to edit.

## Bad

<!-- example:bad rules/06-use-test-each-for-tables.test.jsx -->
```jsx
// Problem: four copies of the same test. To add a case, you copy a block
// and must edit both the input and the title.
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
```
<!-- /example -->

## Good

<!-- example:good rules/06-use-test-each-for-tables.test.jsx -->
```jsx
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
```
<!-- /example -->
