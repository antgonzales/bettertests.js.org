---
name: better-tests
description: JavaScript and TypeScript testing rules from bettertests.js.org. Use whenever you write, edit, or review tests in any JavaScript test runner, including component tests.
---

# Better Tests

Eight rules for writing JavaScript tests that describe behavior and survive refactors.

## How to use this skill

1. Before writing or changing a test, read the rule files that match the task. Each file is short: when it applies, the rule, why it exists, and a bad and good example.
2. Use the project's own test runner and assertion style. The examples use the `describe`, `it`, and `expect` shared by most JavaScript test runners, and Node's built-in `assert`.
3. Before you report the work as done, run the checklist at the bottom.

If a rule conflicts with an explicit instruction from the user or the project's own conventions, follow the instruction and say which rule you set aside.

## Rules

| # | Rule | When it applies |
| --- | --- | --- |
| 1 | [Describe the object](rules/describe-the-object.md) | Writing a top-level `describe` |
| 2 | [Nest describe blocks for context](rules/nest-describe-for-context.md) | Several tests share a condition such as "when signed out" |
| 3 | [Describe expected behavior](rules/describe-expected-behavior.md) | Writing an `it` or `test` title |
| 4 | [Single expectation tests](rules/single-expectation.md) | A test is about to assert on more than one behavior |
| 5 | [Don't use "should"](rules/dont-use-should.md) | Writing an `it` or `test` title |
| 6 | [Don't use mocks](rules/dont-use-mocks.md) | Reaching for a module mock or a spy on a library |
| 7 | [Create only the data you need](rules/create-only-the-data-you-need.md) | Writing `beforeEach`, fixtures, or factories |
| 8 | [Test what the user sees](rules/test-what-the-user-sees.md) | Testing a component or page |

## Checklist before you finish

- Every `describe` names the thing under test, with nested blocks for shared context.
- Every test title states a behavior in the present tense, without "should".
- Each test makes one assertion about one behavior.
- No module mocks or spies on libraries. Network and other boundaries are stubbed at the boundary.
- Setup creates only what the test reads.
- Component tests find elements and assert the way a user would.
