---
name: better-tests
description: JavaScript and TypeScript testing rules from bettertests.js.org. Use whenever you write, edit, or review tests in any JavaScript test runner, including component tests.
---

# Better Tests

Twelve rules for writing JavaScript tests that describe behavior and survive refactors.

## How to use this skill

1. Read the rule files that match the task before you write or change a test. Each file is short: the rule, the reason, a bad example, and a good example.
2. Use the project's own test runner and assertion style. The examples use `describe`, `it`, and `expect`; Testing Library for components; and Node's built-in `assert` for plain functions.
3. Run the checklist at the bottom before you report the work as done.

Every example comes from a test that runs in CI. The bad examples pass too. Each bad example opens with a comment that states the problem.

If a rule conflicts with an explicit instruction from the user or with the project's own conventions, follow the instruction or convention. State which rule you set aside.

## Rules

| # | Rule | When it applies |
| --- | --- | --- |
| 1 | [Describe the object](rules/describe-the-object.md) | Writing a top-level `describe` |
| 2 | [Nest describe blocks for context](rules/nest-describe-blocks-for-context.md) | Several tests share a condition such as "when the user is a guest" |
| 3 | [Describe behavior, not implementation](rules/describe-behavior-not-implementation.md) | Writing an `it` or `test` title |
| 4 | [Don't use "should"](rules/dont-use-should.md) | Writing an `it` or `test` title |
| 5 | [One behavior per test](rules/one-behavior-per-test.md) | A test asserts on more than one outcome |
| 6 | [Use test.each for tables](rules/use-test-each-for-tables.md) | The same assertion runs against several inputs |
| 7 | [Create only the data you need](rules/create-only-the-data-you-need.md) | Writing `beforeEach`, fixtures, or factories |
| 8 | [Test what the user sees](rules/test-what-the-user-sees.md) | Testing a component or page |
| 9 | [Query by role, label and text before test id](rules/query-by-role-before-test-id.md) | Finding an element in a component test |
| 10 | [Await everything async](rules/await-everything-async.md) | A test touches user events, requests, or timers |
| 11 | [Stub the boundary, not your modules](rules/stub-the-boundary-not-your-modules.md) | Reaching for a module mock |
| 12 | [Snapshots are not the default assertion](rules/snapshots-are-not-the-default-assertion.md) | Reaching for a snapshot |

## Checklist before you finish

- Every `describe` names the thing under test, with nested blocks for shared conditions.
- Every test title states a behavior in the present tense, without "should".
- Each test proves one behavior. Repeated cases are a table.
- Setup creates only what the test reads.
- Component tests query by role, label, or text and assert on what the user sees.
- Every async call is awaited. No `setTimeout` waits.
- No mocks of modules the project owns. The network and the clock are stubbed at the boundary.
- Snapshots appear only where the exact output is the behavior.
- The tests ran. The summary reports the actual result.
