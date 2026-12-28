---
title: Create only the data you need
order: 7
---

It is tempting to set up all the data required to avoid errors. Doing so makes
testing in isolation difficult and does not allow you to address situations
with missing data. Add data for specific contexts or individual tests only when
necessary.

## Bad

<!-- example:bad rules/07-create-only-the-data-you-need.test.jsx -->
```jsx
// Problem: every test pays for a user and three reviews. No test can cover
// the guest state or the "no reviews" state without undoing the setup.
describe('<ProductPage />', () => {
  let product;
  let user;
  let reviews;

  beforeEach(() => {
    product = buildProduct();
    user = buildUser();
    reviews = [buildReview(), buildReview(), buildReview()];
  });

  it('shows the product name', () => {
    render(<ProductPage product={product} user={user} reviews={reviews} />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(product.name);
  });

  it('lists the reviews', () => {
    render(<ProductPage product={product} user={user} reviews={reviews} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/07-create-only-the-data-you-need.test.jsx -->
```jsx
describe('<ProductPage />', () => {
  it('shows the product name', () => {
    render(<ProductPage product={buildProduct({ name: 'Wireless Headphones' })} />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Wireless Headphones');
  });

  it('says when there are no reviews', () => {
    render(<ProductPage product={buildProduct()} />);
    expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
  });

  it('lists the reviews', () => {
    const reviews = [
      buildReview({ body: 'Great sound.' }),
      buildReview({ body: 'Too heavy.' }),
    ];
    render(<ProductPage product={buildProduct()} reviews={reviews} />);
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Great sound.',
      'Too heavy.',
    ]);
  });
});
```
<!-- /example -->
