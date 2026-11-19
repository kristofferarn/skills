# Working in this repository

Kristoffer's personal skill library, installed into Claude Code as a plugin
from this repo's own marketplace (`.claude-plugin/`). Every folder under
`skills/` ships to every machine that has the plugin installed.

## This repo is public

Everything here is on public GitHub, even though it's for personal use. Before
writing or committing anything — skills, references, scripts, examples, docs —
check it contains nothing sensitive:

- No secrets: tokens, keys, connection strings, passwords.
- No customer, employer, or colleague details: names, tenant IDs, internal
  URLs, project names, ticket contents, real data in examples.
- No machine-specific paths or personal contact details.

Use made-up placeholders in examples (`contoso.sharepoint.com`, `<tenant-id>`).
If something can't be made generic, it doesn't belong in this repo; it belongs
in the relevant project's own instructions. When in doubt, ask before writing.

## Adding or changing a skill

1. Read the `description` of every existing skill first. If the new material
   overlaps one, extend that skill instead of adding a near-duplicate.
2. Only add skills wanted globally or across many projects. Repo-specific
   knowledge belongs in that repo.
3. Format: `skills/<name>/SKILL.md` with frontmatter `name` (lowercase
   kebab-case, equal to the folder name) and `description` (what it does and
   when to use it, in words a user would actually say; max 1024 chars). Keep
   `SKILL.md` under ~500 lines; push long detail into `references/` and
   deterministic helpers into `scripts/` inside the skill folder. Relative
   links only, never into another skill's folder.
4. Run `node scripts/validate.mjs` and `claude plugin validate .`, fix what
   they report, and keep the skill table in `README.md` in sync.

To remove a skill, delete its folder and its README row.

## Releasing

`plugin.json` deliberately has no `version`: Claude Code then tracks the git
commit, so every push to `main` reaches installed copies on their next update.
Don't add a `version` field — it would freeze installs until it's bumped.
