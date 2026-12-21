---
title: Create only the data you need
category: isolation
order: 7
---

## When

Writing `beforeEach`, fixtures, or factories.

## Rule

Set up only what the test reads. Put setup in the narrowest scope that needs it: inside the test first, then the nearest `describe`. Don't build a complete world at the top of the file to keep every test from erroring.

In fixtures, spell out the fields the assertion depends on and let a factory default the rest.

## Why

Blanket setup makes it impossible to test the empty and missing-data cases, which is where the bugs are. It also hides which data a test depends on, so a reader can't tell why it passes.

## Bad

```javascript
describe('<AccountPage/>', () => {
  beforeEach(signInUser);
  beforeEach(generateOrderHistory);
  beforeEach(generateUserPreferences);

  // ...
});
```

## Good

```javascript
describe('<AccountPage/>', () => {
  it('redirects users who are not signed in', () => {});

  describe('when a user is signed in', () => {
    beforeEach(signInUser);

    it('displays a message when the order history is empty', () => {});

    it('displays the order history', () => {
      generateOrderHistory();
      // ...
    });

    it('displays the user\'s previous preferences', () => {
      generateUserPreferences();
      // ...
    });
  });
});
```
