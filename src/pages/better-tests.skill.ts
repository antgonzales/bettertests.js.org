import type { APIRoute } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { zipSync } from 'fflate';
import { SKILL_DIR } from '../lib/rules';

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
  );
  return nested.flat().sort();
}

// The packaged skill: a zip archive with a single top-level better-tests/ folder.
export const GET: APIRoute = async () => {
  const files: Record<string, Uint8Array> = {};
  for (const path of await walk(SKILL_DIR)) {
    files[`better-tests/${relative(SKILL_DIR, path).split('\\').join('/')}`] = await readFile(path);
  }
  return new Response(zipSync(files, { mtime: new Date('2026-01-01T00:00:00Z') }), {
    headers: { 'Content-Type': 'application/zip' },
  });
};
