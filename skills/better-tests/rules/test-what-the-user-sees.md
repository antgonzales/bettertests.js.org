---
title: Test what the user sees
order: 8
---

Rather than test implementation details, test what the user sees. In front-end
development, that usually means testing DOM behavior. Class names, element
order, and component internals can change in a refactor without a user
noticing, and a test tied to any of them fails for no reason.

## Bad

<!-- example:bad rules/08-test-what-the-user-sees.test.jsx -->
```jsx
// Problem: the test asserts on class names and element order. Renaming a
// class or moving the price fails the test, and the page still looks right.
describe('<ProductPage />', () => {
  it('shows the price', () => {
    const product = buildProduct({ priceCents: 19900 });
    const { container } = render(<ProductPage product={product} />);
    const price = container.querySelector('.product__price');
    expect(price).not.toBeNull();
    expect(price.textContent).toBe('$199.00');
    expect(container.firstChild.children[1]).toBe(price);
  });

  it('marks guests', () => {
    const { container } = render(<ProductPage product={buildProduct()} />);
    expect(container.querySelector('.guest-banner')).not.toBeNull();
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/08-test-what-the-user-sees.test.jsx -->
```jsx
describe('<ProductPage />', () => {
  it('shows the price', () => {
    render(<ProductPage product={buildProduct({ priceCents: 19900 })} />);
    expect(screen.getByText('$199.00')).toBeVisible();
  });

  it('tells guests they are browsing as a guest', () => {
    render(<ProductPage product={buildProduct()} />);
    expect(screen.getByRole('status')).toHaveTextContent('Browsing as a guest');
  });
});
```
<!-- /example -->
