# Skill eval harness (Phase 1)

An **eval** is a graded quiz for the `better-tests` skill. The **harness** loads the answer key you already wrote and scores it with an exit code.

## Fixtures = goldens

Every file in `examples/rules/*.test.jsx` already has:

```text
// example:bad
…anti-pattern…
// example:end

// example:good
…preferred pattern…
// example:end
```

Those regions power the site (via `sync-markdown.mjs`) **and** this eval. Same markers, one source of truth.

## What Phase 1 checks

For each rule that has a **mechanical judge** (starting with `dont-use-should`):

1. `judge(bad)` must **fail**
2. `judge(good)` must **pass**

That proves the judge agrees with the goldens. **No LLM in CI.** Today CI runs `npm test` (rules goldens + judge/load-fixtures unit tests, including the harness-contract check for `04-dont-use-should`). Full `npm run eval` stays local until the workflow one-liner lands.

Testing Library appears in some examples as a query/assertion helper under Vitest (the test runner). It is not a runner.

## Commands

From `examples/`:

```bash
npm test            # rules goldens + eval unit tests (judges / load-fixtures)
npm run eval          # score fixtures; exit 1 on mismatch
npm run eval:list     # list fixture ids and which have judges
npm run eval:prompts  # write prompt packs under eval/out/ (gitignored)
```

`eval:prompts` is for a **future agent loop**: feed `bad` + the skill rule markdown path to an agent, then re-run the same judge on the rewrite. Phase 1 wires the judge; full CI quiz waits on the workflow one-liner.

## Adding the next rule

1. Keep (or add) bad/good regions in `rules/NN-<slug>.test.jsx`
2. Add `eval/judges/<slug>.mjs` exporting `judge(source) => { ok, findings }`
3. Register it in `run.mjs` `JUDGES`
4. `npm run eval` must stay green
