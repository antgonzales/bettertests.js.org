---
title: Query by role, label and text before test id
order: 9
---

Find elements by role, label, and text before test id. It is tempting to use
test ids everywhere because they never change, but a test id proves nothing
about accessibility. Role, label, and text match how users and assistive
technology find elements.

## Bad

<!-- example:bad rules/09-query-by-role-before-test-id.test.jsx -->
```jsx
// Problem: test ids prove nothing about labels or roles. The form could
// lose its <label> elements, and this test would still pass.
describe('<SignUpForm />', () => {
  it('requires an email and a password', async () => {
    render(<SignUpForm />);
    await userEvent.type(screen.getByTestId('signup-email'), 'ada@example.com');
    expect(screen.getByTestId('signup-email')).toHaveValue('ada@example.com');
    expect(screen.getByTestId('signup-password')).toBeRequired();
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/09-query-by-role-before-test-id.test.jsx -->
```jsx
describe('<SignUpForm />', () => {
  it('requires an email and a password', async () => {
    render(<SignUpForm />);
    const email = screen.getByRole('textbox', { name: 'Email' });
    await userEvent.type(email, 'ada@example.com');
    expect(email).toHaveValue('ada@example.com');
    // Password inputs have no ARIA role, so fall back to the label.
    expect(screen.getByLabelText('Password')).toBeRequired();
  });
});
```
<!-- /example -->
