#!/usr/bin/env node
/**
 * Load bad/good example regions from examples/rules/*.test.jsx.
 * Markers match scripts/sync-markdown.mjs:
 *   // example:bad | // example:good
 *   ...code...
 *   // example:end
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const rulesDir = join(here, '..', 'rules');

function extractRegion(testSource, kind, testPath) {
  const start = `// example:${kind}`;
  const startIndex = testSource.indexOf(start);
  if (startIndex === -1) throw new Error(`${testPath}: missing "${start}"`);
  const bodyStart = startIndex + start.length;
  const endIndex = testSource.indexOf('// example:end', bodyStart);
  if (endIndex === -1) throw new Error(`${testPath}: "${start}" has no "// example:end"`);
  return testSource.slice(bodyStart, endIndex).replace(/^\n+|\n+$/g, '');
}

function ruleSlugFromFile(file) {
  // 04-dont-use-should.test.jsx → dont-use-should
  return file.replace(/\.test\.jsx$/, '').replace(/^\d+-/, '');
}

function extractProblemComment(region) {
  const match = region.match(/^\s*\/\/\s*Problem:\s*(.+)$/m);
  return match ? match[1].trim() : undefined;
}

/**
 * @returns {Array<{ id: string, testPath: string, ruleSlug: string, bad: string, good: string, problemComment?: string }>}
 */
export function loadFixtures() {
  const files = readdirSync(rulesDir)
    .filter((f) => f.endsWith('.test.jsx'))
    .sort();

  return files.map((file) => {
    const testPath = `rules/${file}`;
    const source = readFileSync(join(rulesDir, file), 'utf8');
    const bad = extractRegion(source, 'bad', testPath);
    const good = extractRegion(source, 'good', testPath);
    const ruleSlug = ruleSlugFromFile(file);
    const id = file.replace(/\.test\.jsx$/, '');
    return {
      id,
      testPath,
      ruleSlug,
      bad,
      good,
      problemComment: extractProblemComment(bad),
    };
  });
}
