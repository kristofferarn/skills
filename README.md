# skills

A personal, cross-agent collection of reusable [Agent Skills](https://agentskills.io).

## Philosophy

**Skills are the product. Plugins and marketplaces are thin distribution adapters.**

There is exactly one physical copy of every skill, under `skills/`, written in the
open Agent Skills `SKILL.md` format and kept vendor-neutral. Claude Code, Codex,
and any other compatible harness consume that same directory through small
manifests — no per-harness copies, no symlinks, no generated trees.

```text
               canonical skills/
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
      Claude        Codex        skills.sh
      adapter       adapter      (any harness)
```

## Repository structure

```text
skills/                    # canonical skill library — production only
workbench/                 # drafts, experiments, deprecated — never ships
docs/                      # architecture and skill-format documentation
.claude-plugin/            # Claude Code plugin + marketplace manifests
.codex-plugin/             # Codex plugin manifest
.agents/plugins/           # Codex marketplace manifest
scripts/validate.mjs       # dependency-free validation
.github/workflows/         # CI: validation on pushes and PRs
```

Everything under `skills/` is installable and ships whole: both plugin manifests
and generic installers point at the directory itself. That is why unfinished work
lives in `workbench/` instead — harnesses never discover it there.

## Skills

| Skill | Purpose |
|---|---|
| [prototype](skills/prototype/SKILL.md) | Throwaway prototypes that answer a design question — a shareable logic demo or radically different UI variants (ported from [mattpocock/skills](https://github.com/mattpocock/skills), MIT) |

Only broadly useful skills belong here — things wanted globally or across many
projects. Repo-specific guidance lives in [AGENTS.md](AGENTS.md) instead.

## Installation

### Claude Code

```bash
claude plugin marketplace add kristofferarn/skills
claude plugin install kristofferarn-skills@kristofferarn
```

Or from inside a session: `/plugin marketplace add kristofferarn/skills`, then
`/plugin install kristofferarn-skills@kristofferarn`.

**Updates**: `/plugin marketplace update kristofferarn` pulls the latest from
GitHub, or enable auto-update for the marketplace in the `/plugin` UI
(off by default for third-party marketplaces).

### Codex

```bash
codex plugin marketplace add kristofferarn/skills
codex plugin add kristofferarn-skills@kristofferarn
```

**Updates**: `codex plugin marketplace upgrade` re-syncs the git-backed source.

### Any harness (skills.sh)

```bash
npx skills@latest add kristofferarn/skills
```

This copies the skills you pick into the harnesses you pick as ordinary editable
files. Nothing updates behind your back; pull newer versions with
`npx skills update`. Use this for harnesses without native plugin support, or
when you deliberately want local copies you can edit.

## Creating a skill

Skill authoring happens in this repository: open an agent session here and ask
for the skill. [AGENTS.md](AGENTS.md) carries the process — overlap checks,
placement, format, portability rules, validation — with the format detail in
[docs/skill-format.md](docs/skill-format.md). Drafts start in
`workbench/drafts/` and are promoted with `git mv` into `skills/`.

## Updating a skill

Normal Git workflow: edit, validate, commit, push. Installed plugin users pick
the change up on their next marketplace update; skills.sh users when they run
`npx skills update`. Bump `version` in both `.claude-plugin/plugin.json` and
`.codex-plugin/plugin.json` (same value — CI checks) when shipping meaningful
changes.

## Validation

```bash
node scripts/validate.mjs          # skills + all four manifests
claude plugin validate . --strict  # official Claude Code validator (optional locally)
```

CI runs both on every push to main and every pull request.

## Design rules

- Production skills live under `skills/`, and only there.
- Only broadly useful skills ship; repo-specific guidance goes in `AGENTS.md`.
- Skills stay portable: no vendor-specific tool names or harness assumptions.
- One copy per skill — no duplicated harness-specific variants.
- No symlinks as distribution architecture.
- Drafts, experiments, and deprecated skills live under `workbench/`, outside
  the production tree.

## License

[MIT](LICENSE)
