---
title: Describe behavior, not implementation
order: 3
---

Describe the expected behavior as clearly as possible, not the implementation
details. A title tied to the implementation needs a rename each time the code
is refactored.

## Bad

<!-- example:bad rules/03-describe-behavior-not-implementation.test.jsx -->
```jsx
// Problem: the titles describe how the code works today. A refactor that
// keeps the behavior forces a rename. "Correctly" says nothing.
describe('<ProductPage />', () => {
  it('renders the guest-banner element when user prop is null', () => {
    render(<ProductPage product={buildProduct()} user={null} />);
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
  });
});

describe('transformData()', () => {
  it('transforms data correctly', () => {
    const rows = [{ id: 1, display_name: 'Mug', price_cents: 1250 }];
    assert.deepEqual(transformData(rows), [
      { id: 1, name: 'Mug', price: '$12.50' },
    ]);
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/03-describe-behavior-not-implementation.test.jsx -->
```jsx
describe('<ProductPage />', () => {
  it('invites guests to sign in', () => {
    render(<ProductPage product={buildProduct()} />);
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
  });
});

describe('transformData()', () => {
  it('formats prices in dollars', () => {
    const rows = [{ id: 1, display_name: 'Mug', price_cents: 1250 }];
    assert.deepEqual(transformData(rows), [
      { id: 1, name: 'Mug', price: '$12.50' },
    ]);
  });
});
```
<!-- /example -->
