import { describe, expect, it } from 'vitest';
import { loadFixtures } from './load-fixtures.mjs';

describe('loadFixtures', () => {
  it('loads 12 fixtures from rules/', () => {
    const fixtures = loadFixtures();
    expect(fixtures).toHaveLength(12);
  });

  it('gives every fixture non-empty bad and good regions', () => {
    for (const f of loadFixtures()) {
      expect(f.bad.trim().length, f.id).toBeGreaterThan(0);
      expect(f.good.trim().length, f.id).toBeGreaterThan(0);
      expect(f.ruleSlug).toBeTruthy();
    }
  });

  it('loads 04-dont-use-should with should-titles in bad and none in good', () => {
    const fixture = loadFixtures().find((f) => f.id === '04-dont-use-should');
    expect(fixture).toBeDefined();
    expect(/\b(?:it|test)\s*\(\s*['`][^'`]*\bshould\b/i.test(fixture.bad)).toBe(
      true,
    );
    expect(/\b(?:it|test)\s*\(\s*['`][^'`]*\bshould\b/i.test(fixture.good)).toBe(
      false,
    );
  });
});
