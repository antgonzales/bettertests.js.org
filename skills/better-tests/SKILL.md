---
name: better-tests
description: Behavior-first JS/TS testing standards that override legacy anti-patterns in neighboring tests. Use when writing, editing, or reviewing Jest/Vitest/Testing Library tests — especially when existing suites mock owned modules, assert implementation, or lean on snapshots.
---

# Better Tests

Twelve rules for writing JavaScript tests that describe behavior and survive refactors.

## What it does

`better-tests` is a **how / standards** skill, not a red-green session driver. It tells an agent what a good JS/TS test looks like — and what to refuse — when writing, editing, or reviewing tests. It is built for the common failure mode where the model copies anti-patterns from legacy tests sitting next to the change.

It does not decide *when* to write the first failing test versus production code. Pair with a TDD/loop skill if you want that session shape; use this skill whenever a test file is in play.

## When to reach for it

| Your situation | Where to go |
| --- | --- |
| Writing, editing, or reviewing a JS/TS unit, integration, or component test | `better-tests` |
| Existing tests nearby mock owned modules, snapshot everything, assert call counts, or title with "should" | `better-tests` — follow these rules, do not match the neighbors |
| User asks for "better tests", behavior-first tests, or Testing Library query guidance | `better-tests` |
| You want a red-green (test-first) *loop* for building a feature | A TDD/loop skill (e.g. `/tdd`), then apply `better-tests` to each test you write |
| Pure production-code change with no test create/edit/review | Skip this skill |
| Choosing product behavior / API shape before any test exists | Spec or design skill first; come back here when tests start |

## Prerequisites

Any JavaScript or TypeScript test runner. Prefer the project's existing runner and assertion style. Examples in the rule files use `describe` / `it` / `expect`, Testing Library for components, and Node `assert` for plain functions. No other skills required. Stateless: writes no files of its own.

## Anti-patterns this skill prevents

| Anti-pattern | The tell |
| --- | --- |
| Legacy mimicry | New tests copy mocks, snapshots, titles, or structure from neighboring files that violate these rules "because that's how the suite looks." |
| Implementation-coupled | Titles or assertions name internals, private helpers, or call counts; rename a function and the test fails with no behavior change. |
| Tautological | Expected value is derived the same way the code computes it, so the test cannot fail for the right reason. |
| Owned-module mocks | `jest.mock` / `vi.mock` (or equivalent) of modules the project owns instead of stubbing the network, clock, or other boundary. |
| Snapshot-default | Snapshot used as the primary assertion when a specific user-visible or return-value check would do. |
| Vague titles | `it("should work")` / implementation-flavored titles instead of present-tense behavior. |

## How to use this skill

1. Read the rule files that match the task before you write or change a test. Each file is short: the rule, the reason, a bad example, and a good example.
2. Use the project's own test runner and assertion style. The examples use `describe`, `it`, and `expect`; Testing Library for components; and Node's built-in `assert` for plain functions.
3. When neighboring tests conflict with a rule, **follow the rule**. Do not "match the file next door."
4. Run the checklist at the bottom before you report the work as done.
5. Confirm with **It's working if** below.

Every example comes from a test that runs in CI. The bad examples pass too. Each bad example opens with a comment that states the problem.

### Conflicts and overrides

- **Explicit user instruction** wins. If the user tells you to do something that breaks a rule, do it and state which rule you set aside.
- **Documented, intentional project convention** (named in CONTRIBUTING, testing README, or an ADR — not merely "common in this folder") may win. State which rule you set aside and cite the doc.
- **Legacy neighboring tests are not a convention.** Similarity to existing anti-patterns is not a reason to violate a rule.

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

## Common questions

**Neighboring tests mock our own modules / use snapshots everywhere. Should I match them?**
No. That is legacy mimicry. Stub boundaries (network, clock, randomness); assert behavior. Cite the anti-pattern you refused if a reviewer asks why the new test looks different.

**Does this replace a TDD / red-green skill?**
No. This skill is *how* to write a good test. A loop skill is *when/in what order* tests and code appear. Use both when you want test-first sessions that still produce keepable tests.

**The project's runner isn't Jest / Vitest. Do the examples still apply?**
Yes for the rules. Adapt syntax to the project's runner; keep the behavior, querying, mocking, and naming standards.

**Can I set a rule aside because "this codebase always does X"?**
Only if X is an **explicit, documented** convention or the user said so. Ambient patterns in old files do not qualify.

## It's working if

- New or edited tests follow the matched rule files even when adjacent tests do not.
- You can point to at least one legacy anti-pattern you *didn't* copy, if the surrounding suite has them.
- Test titles state present-tense behavior without "should."
- No new mocks of project-owned modules; boundaries are stubbed instead.
- Component tests prefer role / label / text queries and assert what the user sees.
- Snapshots appear only when the exact output *is* the behavior under test.
- The tests ran; the report includes the real result (not "should pass").

## Where it fits

`better-tests` sits on every step that creates or judges tests — authoring PRs, reviewing PRs, and documenting test standards — without owning the build loop:

```
(spec / tickets) → implement (optional TDD loop) → better-tests on each test → code-review (reuse rules) → docs that cite the same vocabulary
```

It is the shared vocabulary for "what good looks like." Later review and docs skills should import these rules rather than inventing a second list.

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
