# Working in this repository

This is a personal cross-agent skill bank: one canonical copy of every skill
under `skills/`, thin Claude Code and Codex adapters on top. Read
[skills/skill-authoring/SKILL.md](skills/skill-authoring/SKILL.md) before
creating or editing any skill — it is the authority on placement, format,
portability, and process here.

Ground rules:

- `skills/` is production and ships whole. Unfinished work goes in `workbench/`.
- One copy per skill; never create harness-specific variants or symlinks.
- Run `node scripts/validate.mjs` after any change to skills or manifests, and
  `claude plugin validate . --strict` after touching a `.claude-plugin/` manifest.
- Keep `version` identical in `.claude-plugin/plugin.json` and
  `.codex-plugin/plugin.json`; bump both in the same commit when shipping.
- Keep the skill table in `README.md` in sync with `skills/`.
