---
title: Nest describe blocks for context
order: 2
---

Avoid putting the same context in every test title. Describe blocks are better
at providing additional context.

## Bad

<!-- example:bad rules/02-nest-describe-blocks-for-context.test.jsx -->
```jsx
// Problem: each title repeats the same condition. It is easy to leave the
// condition out of one title.
describe('<ProductPage />', () => {
  it('shows a guest banner when the user is not signed in', () => {
    render(<ProductPage product={buildProduct()} />);
    expect(screen.getByRole('status')).toHaveTextContent('Browsing as a guest');
  });

  it('links to sign in when the user is not signed in', () => {
    render(<ProductPage product={buildProduct()} />);
    const signIn = screen.getByRole('link', { name: 'Sign in' });
    expect(signIn).toHaveAttribute('href', '/sign-in');
  });

  it('greets the user by name when the user is signed in', () => {
    const user = buildUser({ name: 'Ada' });
    render(<ProductPage product={buildProduct()} user={user} />);
    expect(screen.getByRole('status')).toHaveTextContent('Signed in as Ada');
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/02-nest-describe-blocks-for-context.test.jsx -->
```jsx
describe('<ProductPage />', () => {
  describe('when the user is a guest', () => {
    it('shows a guest banner', () => {
      render(<ProductPage product={buildProduct()} />);
      expect(screen.getByRole('status')).toHaveTextContent('Browsing as a guest');
    });

    it('links to sign in', () => {
      render(<ProductPage product={buildProduct()} />);
      const signIn = screen.getByRole('link', { name: 'Sign in' });
      expect(signIn).toHaveAttribute('href', '/sign-in');
    });
  });

  describe('when the user is signed in', () => {
    it('greets the user by name', () => {
      const user = buildUser({ name: 'Ada' });
      render(<ProductPage product={buildProduct()} user={user} />);
      expect(screen.getByRole('status')).toHaveTextContent('Signed in as Ada');
    });
  });
});
```
<!-- /example -->
