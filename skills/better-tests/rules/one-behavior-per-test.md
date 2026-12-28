---
title: One behavior per test
order: 5
---

Make each test specify one, and only one, behavior. A single behavior helps
find errors by displaying the exact failing test and makes your code readable.
Several assertions are fine when they describe the same behavior. Tests that
check multiple behaviors become unfocused and confusing.

## Bad

<!-- example:bad rules/05-one-behavior-per-test.test.jsx -->
```jsx
// Problem: this test checks three unrelated behaviors. If the price format
// breaks, the failure appears under "guest" and the cart assertion never
// runs.
describe('<ProductPage />', () => {
  it('shows guests the product and lets them add it to the cart', async () => {
    render(<ProductPage product={buildProduct({ priceCents: 19900 })} />);
    expect(screen.getByRole('status')).toHaveTextContent('Browsing as a guest');
    expect(screen.getByText('$199.00')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
    expect(screen.getByText('1 item in cart')).toBeInTheDocument();
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/05-one-behavior-per-test.test.jsx -->
```jsx
describe('<ProductPage />', () => {
  it('tells guests they are browsing as a guest', () => {
    render(<ProductPage product={buildProduct()} />);
    expect(screen.getByRole('status')).toHaveTextContent('Browsing as a guest');
  });

  it('shows the price in dollars', () => {
    render(<ProductPage product={buildProduct({ priceCents: 19900 })} />);
    expect(screen.getByText('$199.00')).toBeInTheDocument();
  });

  it('lets guests add the product to the cart', async () => {
    render(<ProductPage product={buildProduct()} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
    // Two assertions, one behavior: the button stays usable and the count updates.
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeEnabled();
    expect(screen.getByText('1 item in cart')).toBeInTheDocument();
  });
});
```
<!-- /example -->
