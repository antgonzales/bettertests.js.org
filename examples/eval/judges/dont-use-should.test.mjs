import { describe, expect, it } from 'vitest';
import { judge } from './dont-use-should.mjs';
import { loadFixtures } from '../load-fixtures.mjs';

describe('dont-use-should judge', () => {
  it('fails when it() title contains should', () => {
    const result = judge("it('should show the price', () => {})");
    expect(result.ok).toBe(false);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0].kind).toBe('should-in-title');
    expect(result.findings[0].title).toBe('should show the price');
  });

  it('fails when test() title contains should', () => {
    const result = judge('test("should render", () => {})');
    expect(result.ok).toBe(false);
    expect(result.findings[0].title).toBe('should render');
  });

  it('passes when titles do not contain should', () => {
    const result = judge(`it('shows the price', () => {})
test("renders the form", () => {})`);
    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
  });

  it('fails for it.only / it.skip / test.only / test.skip titles with should', () => {
    const cases = [
      "it.only('should focus this case', () => {})",
      "it.skip('should be skipped', () => {})",
      "test.only('should run alone', () => {})",
      "test.skip('should wait', () => {})",
    ];
    for (const source of cases) {
      const result = judge(source);
      expect(result.ok, source).toBe(false);
      expect(result.findings.length, source).toBeGreaterThan(0);
      expect(result.findings[0].kind).toBe('should-in-title');
    }
  });

  it('does not flag should outside the title string', () => {
    const result = judge(`it('shows the price', () => {
  // the button should be enabled
  expect(label).toBe('should stay in the assertion text');
})`);
    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
  });

  it('agrees with the 04-dont-use-should fixture goldens', () => {
    const fixture = loadFixtures().find((f) => f.id === '04-dont-use-should');
    expect(fixture).toBeDefined();
    const bad = judge(fixture.bad);
    const good = judge(fixture.good);
    expect(bad.ok).toBe(false);
    expect(bad.findings.length).toBeGreaterThan(0);
    expect(good.ok).toBe(true);
    expect(good.findings).toEqual([]);
  });
});
