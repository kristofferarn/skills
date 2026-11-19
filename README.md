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
