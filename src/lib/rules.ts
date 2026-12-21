import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

export const SKILL_DIR = join(process.cwd(), 'skills', 'better-tests');
const RULES_DIR = join(SKILL_DIR, 'rules');

export const SITE = {
  title: 'Better Tests',
  description:
    'JavaScript testing best practices for developer joy. Eight rules for tests that describe behavior and survive refactors, to read here or install as a skill for your coding agent.',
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
  /** Plain-text trigger: when the rule applies. */
  when: string;
  /** Path of the rule file in the repository. */
  path: string;
  html: { when: string; rule: string; why: string; bad: string; good: string };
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
  const sections: Record<string, string> = {};
  for (const part of body.split(/^## /m).slice(1)) {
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
      for (const name of ['when', 'rule', 'why', 'bad', 'good']) {
        if (!sections[name]) throw new Error(`${file} is missing a "${name}" section`);
      }
      return {
        id: file.replace(/\.md$/, ''),
        title: data.title,
        order: Number(data.order),
        body,
        summary: firstSentence(plain(sections.rule.split('\n\n')[0])),
        when: plain(sections.when),
        path: `skills/better-tests/rules/${file}`,
        html: {
          when: (await render(sections.when)).replace(/^<p>|<\/p>\s*$/g, ''),
          rule: await render(sections.rule),
          why: await render(sections.why),
          bad: await render(sections.bad),
          good: await render(sections.good),
        },
      } satisfies Rule;
    })
  );
  return rules.sort((a, b) => a.order - b.order);
}

/** A rule as a standalone markdown document. */
export function toMarkdown(rule: Rule) {
  return `# ${rule.title}\n\n${rule.body}\n`;
}
