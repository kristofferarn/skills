# Working in this repository

This is a personal cross-agent skill bank: one canonical copy of every skill
under `skills/`, thin Claude Code and Codex adapters on top. How the
distribution works: [docs/architecture.md](docs/architecture.md).

## What belongs in the bank

`skills/` is only for skills wanted **globally or across many projects**. It is
production and ships whole to anyone who installs the plugin. Repo-specific
guidance — like this file — stays out of the bank. Unfinished work goes in
`workbench/` (`drafts/`, `experiments/`, `deprecated/`), which no installer
discovers; promote with `git mv` into `skills/`.

## Creating or changing a skill

1. Read the `description` of every existing skill first. If the new material
   overlaps one, extend that skill — don't create many tiny overlapping skills.
2. Ask whether it clears the bar above. Repo- or machine-specific knowledge
   belongs in that project's own instructions, not here. When unsure whether
   it's ready, start in `workbench/drafts/`.
3. Follow the format in [docs/skill-format.md](docs/skill-format.md):
   lowercase kebab-case `name` matching the directory name exactly, a
   `description` that states what the skill does and when to activate it, a
   concise `SKILL.md` (under 500 lines) with detail pushed into `references/`
   and deterministic utilities into `scripts/`. Relative links only, never into
   another skill's directory.
4. Keep skills portable: no vendor-specific tool names ("use the Bash tool",
   "call Codex exec"). Prefer "inspect the repository", "run the project's
   existing tests", "use available browser tooling", "modify the required
   files". If harness-specific behavior is unavoidable, isolate it in one
   clearly labelled section.
5. Afterwards: run `node scripts/validate.mjs` and fix what it reports; run
   `claude plugin validate . --strict` if a `.claude-plugin/` manifest changed;
   keep the skill table in `README.md` in sync; and when shipping a meaningful
   change, bump `version` to the same value in **both**
   `.claude-plugin/plugin.json` and `.codex-plugin/plugin.json` in the same
   commit (validation fails on drift).

## Retiring a skill

`git mv` the directory from `skills/` to `workbench/deprecated/`, remove it
from the README table, bump both plugin versions.

## Hard rules

- One copy per skill; never harness-specific variants, generated trees, or
  symlinks as distribution.
- No `SKILL.md` outside `skills/` and `workbench/` — installers fall back to
  scanning the repository, so a stray skill elsewhere could ship by accident.
- Nothing secret, private, or machine-specific anywhere; the repo is public.
