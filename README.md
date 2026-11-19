# skills

My personal [Agent Skills](https://agentskills.io), packaged as a Claude Code
plugin.

## Skills

| Skill | Purpose |
|---|---|
| _none yet_ | |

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
