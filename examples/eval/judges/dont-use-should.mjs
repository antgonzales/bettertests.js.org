#!/usr/bin/env node
/**
 * Mechanical judge for the dont-use-should rule.
 * Fails when an it()/test() title contains the word "should".
 * Includes it.only / it.skip / test.only / test.skip.
 * Reasonable string parse — not a full AST.
 */

const TITLE_CALL =
  /\b(?:it|test)(?:\.(?:only|skip))?\s*\(\s*(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/g;

/**
 * @param {string} source
 * @returns {{ ok: boolean, findings: Array<{ kind: string, title: string, index: number, message: string }> }}
 */
export function judge(source) {
  const findings = [];
  TITLE_CALL.lastIndex = 0;
  let match;
  while ((match = TITLE_CALL.exec(source)) !== null) {
    const title = match[2].replace(/\\([\\'"`])/g, '$1');
    if (/\bshould\b/i.test(title)) {
      findings.push({
        kind: 'should-in-title',
        title,
        index: match.index,
        message: `Test title contains "should": ${JSON.stringify(title)}`,
      });
    }
  }
  return { ok: findings.length === 0, findings };
}
