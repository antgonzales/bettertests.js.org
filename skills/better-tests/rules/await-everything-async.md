---
title: Await everything async
order: 10
---

Await every async call. A missing await can pass the test before the assertion
runs. Wait for the result, not for a fixed amount of time.

## Bad

<!-- example:bad rules/10-await-everything-async.test.jsx -->
```jsx
// Problem: a fixed sleep. If it is too short, the test flakes. If it is too
// long, every run pays for it. getBy* throws if the sleep is not enough.
describe('<SignUpForm />', () => {
  it('confirms the sign-up', async () => {
    render(<SignUpForm />);
    await fillAndSubmit();
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(screen.getByRole('status')).toHaveTextContent('Check your email');
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/10-await-everything-async.test.jsx -->
```jsx
describe('<SignUpForm />', () => {
  it('confirms the sign-up', async () => {
    render(<SignUpForm />);
    await fillAndSubmit();
    expect(await screen.findByRole('status')).toHaveTextContent('Check your email');
  });
});
```
<!-- /example -->
