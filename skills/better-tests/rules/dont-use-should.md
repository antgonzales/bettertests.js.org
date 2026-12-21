---
title: Don't use "should"
category: naming
order: 5
---

## When

Writing an `it` or `test` title.

## Rule

Write titles in the present tense with an active verb. Drop "should".

## Why

"Should" repeats in every title and carries no information about the behavior. Without it, `describe` and `it` read together as a sentence: "`<Cart/>` adds to cart".

## Bad

```javascript
it('should sign up a user', () => {});

it('should prompt a guest to sign up', () => {});

it('should add to cart', () => {});
```

## Good

```javascript
it('signs up a user', () => {});

it('prompts a guest to sign up', () => {});

it('adds to cart', () => {});
```
