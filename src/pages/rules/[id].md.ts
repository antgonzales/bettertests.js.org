import type { APIRoute, GetStaticPaths } from 'astro';
import { getRules, toMarkdown, type Rule } from '../../lib/rules';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getRules()).map((rule) => ({ params: { id: rule.id }, props: { rule } }));

export const GET: APIRoute = ({ props }) =>
  new Response(toMarkdown(props.rule as Rule), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
