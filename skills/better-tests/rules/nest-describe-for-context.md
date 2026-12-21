---
title: Nest describe blocks for context
category: naming
order: 2
---

## When

Two or more tests repeat the same condition in their titles, such as "when not logged in".

## Rule

Move the shared condition into a nested `describe` that starts with "when" or "with". Keep nesting to one or two levels. Don't nest to walk through the steps of a user flow.

## Why

The condition is stated once, the test titles get shorter, and setup for that condition has an obvious home.

## Bad

```javascript
describe('<ProductPage/>', () => {
  it('displays the user as a guest when not logged in', () => {});

  it('prompts the user to login/signup in cart when not logged in', () => {});

  it('allows the user to proceed as a guest to checkout when not logged in', () => {});
});
```

## Good

```javascript
describe('<ProductPage/>', () => {
  describe('when the user is a guest', () => {
    it('displays the user as a guest', () => {});

    it('prompts the user to login/signup in cart', () => {});

    it('allows the user to proceed as a guest', () => {});
  });
});
```
