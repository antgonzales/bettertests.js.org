import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

export const SKILL_DIR = join(process.cwd(), 'skills', 'better-tests');
const RULES_DIR = join(SKILL_DIR, 'rules');

export const SITE = {
  title: 'Better Tests',
  description:
    'JavaScript testing best practices for developer joy. Twelve recommendations for tests that describe behavior and survive refactors, to read here or install as a skill for your coding agent.',
  repo: 'antgonzales/bettertests.js.org',
  repoUrl: 'https://github.com/antgonzales/bettertests.js.org',
  author: 'Anthony Gonzales',
};

export interface Rule {
  id: string;
  title: string;
  order: number;
  /** The rule file without its front matter. */
  body: string;
  /** Plain-text summary for meta tags and indexes. */
  summary: string;
  /** Path of the rule file in the repository. */
  path: string;
  /** Path of the test file the examples are lifted from. */
  testPath: string;
  html: { prose: string; bad: string; good: string };
}

const processor = await createMarkdownProcessor({
  syntaxHighlight: 'shiki',
  shikiConfig: { theme: 'one-dark-pro' },
});

async function render(markdown: string) {
  return (await processor.render(markdown)).code;
}

function parse(source: string) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error('Rule file is missing front matter');
  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = match[2].trim();
  const parts = body.split(/^## /m);
  const sections: Record<string, string> = { prose: parts[0].trim() };
  for (const part of parts.slice(1)) {
    const nl = part.indexOf('\n');
    sections[part.slice(0, nl).trim().toLowerCase()] = part.slice(nl + 1).trim();
  }
  return { data, body, sections };
}

function plain(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstSentence(text: string) {
  const match = text.match(/^.*?[.:](?=\s|$)/);
  return (match ? match[0] : text).replace(/:$/, '.');
}

let cache: Promise<Rule[]> | undefined;

export function getRules(): Promise<Rule[]> {
  cache ??= load();
  return cache;
}

async function load(): Promise<Rule[]> {
  const files = (await readdir(RULES_DIR)).filter((f) => f.endsWith('.md'));
  const rules = await Promise.all(
    files.map(async (file) => {
      const { data, body, sections } = parse(await readFile(join(RULES_DIR, file), 'utf8'));
      for (const name of ['prose', 'bad', 'good']) {
        if (!sections[name]) throw new Error(`${file} is missing a "${name}" section`);
      }
      return {
        id: file.replace(/\.md$/, ''),
        title: data.title,
        order: Number(data.order),
        body,
        summary: firstSentence(plain(sections.prose.split('\n\n')[0])),
        path: `skills/better-tests/rules/${file}`,
        testPath: `examples/${sections.bad.match(/<!-- example:bad (\S+) -->/)?.[1] ?? ''}`,
        html: {
          prose: await render(sections.prose),
          bad: await render(sections.bad),
          good: await render(sections.good),
        },
      } satisfies Rule;
    })
  );
  rules.sort((a, b) => a.order - b.order);
  await checkSkillLinks(rules);
  return rules;
}

/**
 * SKILL.md links to each rule file by name. Fail the build if a link points
 * at a missing file, or if a rule file is not linked, so agents never get a
 * dead link or miss a rule.
 */
async function checkSkillLinks(rules: Rule[]) {
  const skill = await readFile(join(SKILL_DIR, 'SKILL.md'), 'utf8');
  const linked = new Set([...skill.matchAll(/\]\(rules\/([^)]+)\.md\)/g)].map((m) => m[1]));
  const ids = new Set(rules.map((r) => r.id));
  const missing = [...linked].filter((id) => !ids.has(id));
  const unlinked = [...ids].filter((id) => !linked.has(id));
  if (missing.length) throw new Error(`SKILL.md links to rules that do not exist: ${missing.join(', ')}`);
  if (unlinked.length) throw new Error(`SKILL.md does not link to these rules: ${unlinked.join(', ')}`);
}

/** A rule as a standalone markdown document. */
export function toMarkdown(rule: Rule) {
  return `# ${rule.title}\n\n${rule.body}\n`;
}
