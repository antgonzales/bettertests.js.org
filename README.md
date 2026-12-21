# Better Tests

JavaScript testing best practices for developer joy. Eight rules, published as a website and as an agent skill.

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
src/                             Astro site that renders the rule files
.claude-plugin/                  Claude Code plugin and marketplace manifests
```

To change a rule, edit its file in `skills/better-tests/rules/`. Each rule has five sections: When, Rule, Why, Bad, Good. The site, `llms.txt`, the markdown routes, and the `.skill` download all rebuild from those files.

## Develop

```sh
npm install
npm run dev
npm run build
```

Pushes to `master` deploy to GitHub Pages through `.github/workflows/deploy.yml`.
