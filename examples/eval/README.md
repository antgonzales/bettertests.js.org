# Fixture quiz

A **fixture quiz** scores the bad/good goldens you already wrote in `examples/rules/*.test.jsx`. Small **judges** (`eval/judges/*.mjs`) check each region; `npm run eval` exits non-zero when a judge disagrees with a golden.

No model in CI. This is a quiz for the `better-tests` skill’s answer key, not more prose.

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

Those regions power the site (via `sync-markdown.mjs`) **and** this quiz. Same markers, one source of truth.

## What the quiz checks

For each rule that has a **mechanical judge** (starting with `dont-use-should`):

1. `judge(bad)` must **fail**
2. `judge(good)` must **pass**

That proves the judge agrees with the goldens. **No LLM.**

**CI today:** `npm test` covers judge unit tests, `loadFixtures`, and a golden integration case (`loadFixtures` → `judge` on real `04-dont-use-should` bad/good). It does **not** claim to run the CLI quiz.

**Local / agent use:** `npm run eval` is the full fixture quiz (exit code). A workflow step that runs it after `sync:check` can land later when the PAT has workflow scope — until then, treat the CLI as local.

Testing Library appears in some examples as a query/assertion helper under Vitest (the test runner). It is not a runner.

## Commands

From `examples/`:

```bash
npm test            # rules goldens + eval unit tests (judges / load-fixtures / golden contract)
npm run eval          # fixture quiz CLI; exit 1 on mismatch
npm run eval:list     # list fixture ids and which have judges
npm run eval:prompts  # write prompt packs under eval/out/ (gitignored)
```

`eval:prompts` is for a **future agent loop**: feed `bad` + the skill rule markdown path to an agent, then re-run the same judge on the rewrite. The fixture quiz wires the judges and scores goldens; the agent loop is next.

## Adding the next rule

1. Keep (or add) bad/good regions in `rules/NN-<slug>.test.jsx`
2. Add `eval/judges/<slug>.mjs` exporting `judge(source) => { ok, findings }`
3. Register it in `run.mjs` `JUDGES`
4. `npm run eval` must stay green
