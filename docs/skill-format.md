# Skill format

The canonical format is the open Agent Skills specification
(https://agentskills.io/specification). This file summarizes what matters when
authoring skills in this repository.

## SKILL.md frontmatter

```yaml
---
name: my-skill
description: What it does and when to use it.
---
```

| Field | Required | Constraints |
|---|---|---|
| `name` | yes | 1–64 chars; lowercase `a-z`, `0-9`, hyphens; no leading/trailing hyphen; no `--`; must equal the directory name |
| `description` | yes | 1–1024 chars, non-empty |
| `license` | no | short license identifier |
| `compatibility` | no | 1–500 chars; only when the skill has real environment requirements |
| `metadata` | no | string-to-string map |
| `allowed-tools` | no | experimental in the spec; some harnesses ignore it — do not rely on it |

Harness-specific frontmatter (Claude Code's `model`, `disable-model-invocation`,
etc.) is tolerated by other harnesses but ignored there. Use such fields only when
the skill still behaves sensibly in a harness that ignores them.

## Writing the description

The description is the only thing loaded for every skill at startup; the agent
uses it to decide when to read the rest. So:

- Say what the skill does *and* the situations that should trigger it
  ("Use when…").
- Include the words a user would actually say.
- Don't waste it on implementation detail.

## Body guidelines

- Under 500 lines / roughly 5000 tokens; concise instructions, not an essay.
- Progressive disclosure: the body carries the workflow; anything long
  (specs, tables, worked examples) goes in `references/` behind a link with a
  one-line pointer saying when to read it.
- Keep each `references/` file focused on one topic; keep file references one
  level deep, relative to the skill directory.
- `scripts/` is for deterministic, reusable utilities the skill tells the agent
  to run — not for one-off code.
- `assets/` is for templates, images, and data files.

## Codex sidecar (optional)

A skill may carry `agents/openai.yaml` next to its `SKILL.md` for Codex-specific
UI metadata (display name, `policy.allow_implicit_invocation: false` as the
analog of Claude's `disable-model-invocation`). Only add it when a skill is
user-invoked or needs distinct display metadata; a skill must be user-invoked in
both harnesses or in neither.
