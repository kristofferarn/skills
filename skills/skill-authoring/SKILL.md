---
name: skill-authoring
description: Create, review, improve, or retire skills in this skill bank. Use when asked to add a skill, turn knowledge into a skill, edit or restructure an existing skill, review skill quality, or decide whether something belongs in this repository.
---

# Skill authoring

This repository is a personal, cross-agent skill bank. One canonical copy of every
skill lives under `skills/`; Claude Code, Codex, and other harnesses consume that
same directory through thin adapters. Details:
[repository architecture](references/repository-architecture.md).

## Before creating anything

1. List the directories under `skills/` and read the `description` of each existing
   skill. If the new material overlaps an existing skill, extend that skill instead
   of creating a new one. Do not create many tiny overlapping skills.
2. Decide where it belongs:
   - `skills/` — production only: finished, installable, portable, safe for every
     supported harness. Everything here ships to anyone who installs the plugin.
   - `workbench/drafts/` — not ready yet.
   - `workbench/experiments/` — may never be ready.
   - `workbench/deprecated/` — retired skills, moved here rather than deleted.
   When in doubt, start in `workbench/drafts/` and promote by moving the directory.

## Creating a skill

A skill is one directory containing a `SKILL.md`:

```text
skills/<skill-name>/
├─ SKILL.md          # required: frontmatter + concise instructions
├─ references/       # optional: detailed docs, loaded on demand
├─ scripts/          # optional: deterministic, reusable utilities
└─ assets/           # optional: templates, images, data
```

Rules — the full format with examples is in
[skill format](references/skill-format.md), and `scripts/validate.mjs` at the
repository root enforces the mechanical ones:

- Name: lowercase kebab-case, 1–64 chars, and the **directory name must match the
  `name` field exactly**. Names must be unique across the repository.
- Description: 1–1024 chars stating what the skill does **and when to activate it**.
  The description is the trigger; write it for the agent choosing among skills.
- Keep `SKILL.md` concise and focused — under 500 lines. Move detail into focused
  files under `references/` and link to them; put deterministic, reusable logic in
  `scripts/`. Only add supporting directories a skill actually uses.
- All links and file references are relative paths from the skill's own directory,
  and must resolve. Never link into another skill's directory.
- Don't repeat instructions that another skill in this repository already carries.

## Portability

Skills must work in any Agent Skills harness. Avoid vendor-specific tool names
("use the Bash tool", "call Codex exec"). Prefer portable phrasing:

- "inspect the repository" / "run the project's existing tests"
- "use available browser tooling" / "modify the required files"

If harness-specific behavior is genuinely unavoidable, isolate it in one clearly
labelled section or reference file and keep the rest portable.

## After creating or changing a skill

1. Run `node scripts/validate.mjs` from the repository root and fix what it reports.
2. Update the skill list in `README.md` if a production skill was added, renamed,
   or retired.
3. When shipping a meaningful change, bump `version` in **both**
   `.claude-plugin/plugin.json` and `.codex-plugin/plugin.json` (they must match;
   validation checks this).

## Retiring a skill

Move the directory from `skills/` to `workbench/deprecated/`, remove it from the
README skill list, and bump the plugin versions.
