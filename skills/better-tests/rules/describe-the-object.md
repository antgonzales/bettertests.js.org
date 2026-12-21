---
title: Describe the object
category: naming
order: 1
---

## When

Writing a top-level `describe`.

## Rule

Name the function, class, or component under test the way its documentation would. Write functions with open parentheses and no parameters, like `parseInt()` on MDN. Write components as tags.

## Why

The name is the first line of every failure message. A reader should be able to search the codebase for it and land on the code.

## Bad

```javascript
describe('a function to transform data', () => {});

describe('a class to track analytics', () => {});

describe('a React component to render dates', () => {});

describe('a web component to render dates', () => {});
```

## Good

```javascript
describe('transformData()', () => {});

describe('Analytics()', () => {});

describe('<Dates/>', () => {});

describe('<date-list>', () => {});
```
