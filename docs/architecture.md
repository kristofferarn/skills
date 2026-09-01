# Repository architecture

**Skills are the product. Harness plugins and marketplaces are thin distribution
adapters over one canonical `skills/` directory.**

```text
               canonical skills/          ← the only copy of every skill
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   .claude-plugin/  .codex-plugin/  skills.sh / npx skills
   (Claude Code     + .agents/plugins/  (copies files into any
    marketplace)    (Codex marketplace)  supported harness)
```

## Layout

| Path | Role |
|---|---|
| `skills/` | Canonical, production-only skill tree. Every harness consumes this directory whole, so nothing unfinished may live here. |
| `workbench/` | Drafts, experiments, deprecated skills. Never shipped: harnesses and installers only discover `skills/`. |
| `.claude-plugin/plugin.json` | Claude Code plugin manifest. Skills are picked up from `skills/` by default discovery — no per-skill list to maintain. |
| `.claude-plugin/marketplace.json` | Claude Code marketplace listing this repo as its own single plugin (`"source": "./"`). |
| `.codex-plugin/plugin.json` | Codex plugin manifest; `"skills": "./skills/"` points at the same tree. |
| `.agents/plugins/marketplace.json` | Codex marketplace listing this repo as its own single plugin. |
| `docs/` | Repository documentation: this file and the skill format. |
| `scripts/validate.mjs` | Dependency-free validation, run locally and in CI. |
| `.github/workflows/validate.yml` | Runs validation on pushes to main and pull requests. |

## Invariants

1. **Exactly one physical copy of each skill.** No harness-specific skill trees,
   no generated copies, no symlinks as distribution.
2. **`skills/` is production.** Both plugin manifests expose the whole directory,
   and `skills.sh` discovers it as the standard container, so anything placed
   there ships immediately. Unfinished work goes in `workbench/`.
3. **No `SKILL.md` outside `skills/` and `workbench/`.** Installers fall back to
   scanning the repository, so a stray skill elsewhere could ship by accident.
4. **One version.** `.claude-plugin/plugin.json` and `.codex-plugin/plugin.json`
   carry the same `version`; bump both in the same commit. Validation fails on
   drift.
5. **Portable by default.** See the portability rules in `AGENTS.md`.
6. **Broadly useful only.** The bank holds skills wanted globally or across
   many projects; repo-specific guidance lives in `AGENTS.md`, not in a skill.

## Why this works without curation lists

Some skill libraries keep drafts inside `skills/` in extra buckets and must then
enumerate shipped skills per harness (and Codex's manifest only accepts a single
skills path, which makes that impossible without symlinks or copies). This
repository avoids the whole problem by keeping `skills/` production-only: every
adapter can point at the directory root, and promotion is `git mv` from
`workbench/` into `skills/`.

## Adding another harness later

Add that harness's thin manifest pointing at `skills/` (or document its
installer command). Do not restructure `skills/`, and do not copy skills.
