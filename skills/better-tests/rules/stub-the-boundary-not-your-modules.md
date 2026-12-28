---
title: Stub the boundary, not your modules
order: 11
---

Stub the environment, such as the network and the clock, not modules you own.
Mocks are a code smell. Mocks are tempting but often test too much
implementation and not enough behavior. You may want to use different tools in
the future, and testing their implementation details only stops you from
refactoring.

## Bad

<!-- example:bad rules/11-stub-the-boundary-not-your-modules.test.jsx -->
```jsx
// Problem: the test mocks a module the project owns. The real request is
// never made, so a wrong URL, header, or body in api.js still passes.
// (Jest: jest.spyOn)
describe('<SignUpForm />', () => {
  it('signs up a new user', async () => {
    vi.spyOn(api, 'createAccount').mockResolvedValue({ id: 1 });
    render(<SignUpForm />);
    await fillAndSubmit();
    expect(api.createAccount).toHaveBeenCalledWith({
      email: 'ada@example.com',
      password: 'correct horse battery',
    });
  });
});
```
<!-- /example -->

## Good

<!-- example:good rules/11-stub-the-boundary-not-your-modules.test.jsx -->
```jsx
describe('<SignUpForm />', () => {
  it('signs up a new user', async () => {
    server.use(
      http.post(`${api.API_URL}/accounts`, () =>
        HttpResponse.json({ id: 1 }, { status: 201 }),
      ),
    );
    render(<SignUpForm />);
    await fillAndSubmit();
    expect(await screen.findByRole('status')).toHaveTextContent('Check your email');
  });

  it('shows the server error when the email is taken', async () => {
    server.use(
      http.post(`${api.API_URL}/accounts`, () =>
        HttpResponse.json({ message: 'Email already registered' }, { status: 409 }),
      ),
    );
    render(<SignUpForm />);
    await fillAndSubmit();
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Email already registered');
  });
});
```
<!-- /example -->
