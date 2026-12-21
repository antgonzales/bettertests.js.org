import type { APIRoute } from 'astro';
import { getRules, SITE } from '../lib/rules';

export const GET: APIRoute = async ({ site }) => {
  const rules = await getRules();
  const url = (path: string) => new URL(path, site).href;
  const text = `# ${SITE.title}

> ${SITE.description}

Examples use the describe, it, and expect syntax shared by most JavaScript test runners, and Node's built-in assert. Each rule states when it applies, the rule, why it exists, and a bad and good example.

## Rules

${rules.map((r) => `- [${r.title}](${url(`/rules/${r.id}.md`)}): ${r.summary}`).join('\n')}

## Skill

- [Install instructions](${url('/#install')}): add the rules to a coding agent with \`npx skills add ${SITE.repo}\`
- [better-tests.skill](${url('/better-tests.skill')}): the packaged skill as a zip archive
- [Source](${SITE.repoUrl}/tree/master/skills/better-tests): SKILL.md and the rule files

## Optional

- [All rules in one file](${url('/llms-full.txt')})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
