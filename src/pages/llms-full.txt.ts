import type { APIRoute } from 'astro';
import { getRules, SITE, toMarkdown } from '../lib/rules';

export const GET: APIRoute = async () => {
  const rules = await getRules();
  const text = `# ${SITE.title}\n\n> ${SITE.description}\n\n${rules
    .map((r) => toMarkdown(r).replace(/^(#+) /gm, '#$1 '))
    .join('\n')}`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
