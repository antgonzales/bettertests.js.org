---
title: Describe expected behavior
category: naming
order: 3
---

## When

Writing an `it` or `test` title.

## Rule

State what the code does for its caller or user. Leave out status codes, function names, and other implementation details. Avoid "correctly", "properly", and "works", which say nothing about the behavior.

## Why

A behavior title stays true through a refactor. An implementation title has to be rewritten every time the internals move, and it tells a reader nothing about why the test exists.

## Bad

```javascript
it('responds with a 302 if the user is not logged in', () => {});

it('transforms data correctly', () => {});

it('calls onSubmit when the user clicks the button', () => {});
```

## Good

```javascript
it('redirects guest users', () => {});

it('retrieves column ids from columns', () => {});

it('submits the form', () => {});
```
