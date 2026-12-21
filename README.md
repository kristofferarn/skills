# skills

My personal [Agent Skills](https://agentskills.io), packaged as a Claude Code
plugin.

## Skills

| Skill | Purpose |
|---|---|
| [grilling](skills/grilling/SKILL.md) | Interviews you about a plan in rounds until every decision is settled |
| [domain-modeling](skills/domain-modeling/SKILL.md) | Keeps a project glossary and decision records (ADRs) in `docs/` |
| [grill-with-docs](skills/grill-with-docs/SKILL.md) | Grilling plus domain-modeling in one session (start it yourself) |
| [to-spec](skills/to-spec/SKILL.md) | Writes the conversation up as a spec in `docs/specs/`, ready to implement from after compacting |
| [implement-spec](skills/implement-spec/SKILL.md) | Builds a spec from `docs/specs/`, then cleans up: verification steps, ADRs, spec deleted |
| [issue-format](skills/issue-format/SKILL.md) | How issues are written so non-developers can read them: plain language first, technical details below |
| [create-issue](skills/create-issue/SKILL.md) | Drafts a new GitHub issue in that format and creates it after approval |
| [refine-issue](skills/refine-issue/SKILL.md) | Investigates an existing issue and rewrites it in that format after approval |
| [create-pr](skills/create-pr/SKILL.md) | Writes and opens a PR the whole team can read: plain summary, how to verify, risk, technical details below |
| [wordpress-changelog](skills/wordpress-changelog/SKILL.md) | Writes release entries for a WordPress changelog page in its paste-in text format, with a block template for new pages (start it yourself) |

grilling, domain-modeling, grill-with-docs, to-spec and implement-spec are adapted from
[mattpocock/skills](https://github.com/mattpocock/skills), MIT License,
Copyright (c) 2026 Matt Pocock.

## Install

```bash
claude plugin marketplace add kristofferarn/skills
claude plugin install kristofferarn-skills@kristofferarn
```

Then turn on auto-update: `/plugin` → **Marketplaces** → `kristofferarn` →
enable auto-update. Without it, pull changes manually with
`/plugin marketplace update kristofferarn`.

Skills use the open `SKILL.md` format, so other agents can use them too, e.g.
`npx skills add kristofferarn/skills`.

## Working on skills

See [AGENTS.md](AGENTS.md). Validate with:

```bash
node scripts/validate.mjs
claude plugin validate .
```

## License

[MIT](LICENSE)
