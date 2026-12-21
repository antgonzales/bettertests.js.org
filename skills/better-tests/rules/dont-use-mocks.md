---
title: Don't use mocks
category: isolation
order: 6
---

## When

Reaching for a module mock, or a spy on a library the code calls.

## Rule

Don't mock modules the project owns or the libraries it calls. Run the real code and stub the environment at its edge, the way jsdom stubs a browser DOM:

- Network: intercept requests with [msw](https://mswjs.io/) or [nock](https://github.com/nock/nock).
- Time: use fake timers.
- Storage, location, and other browser APIs: use the test environment's implementation.

If a dependency can't be reached this way, pass it in as an argument or prop and hand the test a small fake.

## Why

Mocks are a code smell. A module mock ties the test to which library the code imports and how it calls it. Swap `axios` for `fetch` and every test fails while the app still works. A boundary stub only knows the request and the response, so the test keeps passing through that refactor and fails when the behavior changes.

## Bad

```javascript
import assert from 'node:assert/strict';
import { it, mock } from 'node:test';

it('signs up a new user', async () => {
  const post = mock.method(axios, 'post', async () => ({ status: 201 }));
  render(<UserForm />);

  await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));

  assert.equal(post.mock.callCount(), 1);
  assert.equal(post.mock.calls[0].arguments[0], 'http://localhost/user/new');
});
```

## Good

```javascript
const server = setupServer();

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it('signs up a new user', async () => {
  server.use(
    http.post('http://localhost/user/new', () =>
      HttpResponse.json({ id: 1 }, { status: 201 })
    )
  );
  render(<UserForm />);

  await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));

  assert.ok(await screen.findByText('Thanks for signing up'));
});
```
