---
name: create-pr
description: Write and open a GitHub pull request the whole team can read - what changed and why in plain language first, how to verify and the risk, technical detail below. Use whenever writing a PR title or description, or opening a pull request.
---

# Create PR

PRs are read by the whole team, including people who are not developers. Anyone should understand what the PR changes and why from its title and top section alone. How it was solved goes in its own section at the bottom.

Write in English unless the user asks for another language.

## Process

1. **Understand the change.** Read the diff against the base branch, the commit messages, and any linked issue. Use the project's glossary terms if `docs/GLOSSARY.md` exists. If the branch still contains a spec in `docs/specs/`, point it out: specs are deleted before the PR.
2. **Draft the title and body** using the template below.
3. **Show the draft** and wait for the user's OK. Revise until they approve. Never push or open a PR without approval.
4. **Open it.** Push the branch if it isn't pushed, then `gh pr create --title "<title>" --body-file <file> --base <base>`, writing the body to a temporary file outside the repository. Open it as a draft, or add reviewers or labels, only if the user asks. Report the PR's link.

## Writing the top part

Everything above **Technical details** is for everyone:

- **Title:** what changes for users, in plain words. "Documents with an apostrophe in the title can be saved again", not "Fix encoding in save handler".
- Short sentences and everyday words. If a technical term can't be avoided, explain it in a few words the first time.
- No file names, function names, or code.

## Template

```md
## Summary

{2-4 sentences: what changes, for whom, and why.}

Closes #{issue}

## How to verify

{Numbered steps a reviewer can follow by hand in the app, including the edge cases that matter.}

## Risk

{One or two sentences: is this easy to undo if something goes wrong, and what else could it affect?}

## Technical details

{How it was solved: approach, main files and components touched, notable decisions and their reasons. Where it helps, a small diff sketch or tree of the changed structure.}
```

Omit `Closes #` when there's no issue, and omit any section that would be empty.
