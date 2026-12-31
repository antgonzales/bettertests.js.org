#!/usr/bin/env node
/**
 * Phase 1 skill eval harness.
 * Scores existing bad/good fixtures with mechanical judges.
 * No LLM in CI. Optional --write-prompts for a future agent loop.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFixtures } from './load-fixtures.mjs';
import { judge as judgeDontUseShould } from './judges/dont-use-should.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const listOnly = args.includes('--list');
const writePrompts = args.includes('--write-prompts');

/** @type {Record<string, (source: string) => { ok: boolean, findings: unknown[] }>} */
const JUDGES = {
  'dont-use-should': judgeDontUseShould,
};

const SKILL_RULE_PATH = {
  'dont-use-should': 'skills/better-tests/rules/dont-use-should.md',
};

function main() {
  const fixtures = loadFixtures();

  if (listOnly) {
    for (const f of fixtures) {
      const hasJudge = Boolean(JUDGES[f.ruleSlug]);
      console.log(`${f.id}\t${f.ruleSlug}\t${hasJudge ? 'judge' : 'no-judge'}`);
    }
    return;
  }

  if (writePrompts) {
    const outDir = join(here, 'out');
    mkdirSync(outDir, { recursive: true });
    let written = 0;
    for (const f of fixtures) {
      if (!JUDGES[f.ruleSlug]) continue;
      const skillPath = SKILL_RULE_PATH[f.ruleSlug] ?? `skills/better-tests/rules/${f.ruleSlug}.md`;
      const pack = {
        id: f.id,
        ruleSlug: f.ruleSlug,
        skillRulePath: skillPath,
        instruction:
          'Rewrite the bad test region so it follows the skill rule. Do not change product behavior under test. Prefer the smallest edit that removes the Problem.',
        problemComment: f.problemComment ?? null,
        bad: f.bad,
        // gold kept for offline scoring; agents should not be shown this in a blind run
        goodReferencePath: f.testPath,
      };
      const path = join(outDir, `${f.id}.prompt.json`);
      writeFileSync(path, JSON.stringify(pack, null, 2) + '\n');
      written += 1;
      console.log(`wrote ${path}`);
    }
    console.log(`Wrote ${written} prompt pack(s) under examples/eval/out/ (gitignored).\nAgent loop is next; CI does not call an LLM.`);
    return;
  }

  const judged = fixtures.filter((f) => JUDGES[f.ruleSlug]);
  if (judged.length === 0) {
    console.error('No fixtures matched an installed judge.');
    process.exit(1);
  }

  let failed = 0;
  console.log('better-tests skill eval (Phase 1)\n');

  for (const f of judged) {
    const judge = JUDGES[f.ruleSlug];
    const badResult = judge(f.bad);
    const goodResult = judge(f.good);

    const badOk = !badResult.ok; // bad must FAIL the judge
    const goodOk = goodResult.ok; // good must PASS

    if (badOk && goodOk) {
      console.log(`PASS  ${f.id}  (bad fails judge, good passes)`);
    } else {
      failed += 1;
      console.log(`FAIL  ${f.id}`);
      if (!badOk) {
        console.log(`  expected judge(bad) to fail, but it passed`);
      } else {
        console.log(`  judge(bad) findings: ${badResult.findings.length}`);
        for (const finding of badResult.findings) {
          console.log(`    - ${finding.message}`);
        }
      }
      if (!goodOk) {
        console.log(`  expected judge(good) to pass, but findings:`);
        for (const finding of goodResult.findings) {
          console.log(`    - ${finding.message}`);
        }
      }
    }
  }

  const skipped = fixtures.length - judged.length;
  console.log('');
  console.log(
    `Summary: ${judged.length - failed} passed, ${failed} failed, ${skipped} fixture(s) without a judge yet`,
  );

  if (failed > 0) process.exit(1);
}

main();
