# Better Tests

JavaScript testing best practices for people and coding agents. Twelve rules, published as a website and as an agent skill.

Site: https://bettertests.js.org

## Install the skill

```sh
npx skills add antgonzales/bettertests.js.org
```

In Claude Code:

```sh
claude plugin marketplace add antgonzales/bettertests.js.org
claude plugin install better-tests@bettertests
```

Or download the packaged skill from https://bettertests.js.org/better-tests.skill.

## How the repo is organized

The skill is the source of truth. The site is generated from it.

```
skills/better-tests/SKILL.md     the skill entry point
skills/better-tests/rules/*.md   one file per rule
examples/                        the tests every code block is lifted from
src/                             Astro site that renders the rule files
.claude-plugin/                  Claude Code marketplace; installs only skills/better-tests
```

To change a rule's prose, edit its file in `skills/better-tests/rules/`. To change an example, edit the test in `examples/rules/` and run `npm run sync` there; CI fails if the two differ. See `examples/README.md`.

The site, `llms.txt`, the markdown routes, and the `.skill` download all rebuild from the rule files.

## Develop

```sh
npm install
npm run dev
npm run build
```

Pushes to `master` deploy to GitHub Pages through `.github/workflows/deploy.yml`.
