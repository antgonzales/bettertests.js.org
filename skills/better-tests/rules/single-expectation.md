---
title: Single expectation tests
category: assertions
order: 4
---

## When

A test is about to assert on more than one behavior, or its title contains "and".

## Rule

Make one assertion for each test. Each test specifies one behavior. If the title needs "and", split the test.

## Why

A failing run names the exact behavior that broke. With several expectations in one test, the first failure hides the rest and the title no longer says what went wrong.

## Bad

```javascript
it('redirects guests to the home page and prompts them to sign in', () => {
  // ...
  assert.equal(isUserLoggedIn, false);
  assert.equal(isHomePage, true);
  assert.equal(hasSigninPrompt, true);
});
```

## Good

```javascript
it('redirects guests to the home page', () => {
  // ...
  assert.equal(isHomePage, true);
});

it('prompts guests to sign in', () => {
  // ...
  assert.equal(hasSigninPrompt, true);
});
```
