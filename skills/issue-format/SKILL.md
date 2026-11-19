---
name: issue-format
description: How GitHub issues are written so the whole team can read them, including non-developers - plain language at the top, technical detail in its own section below. Use whenever writing or rewriting the title or body of a GitHub issue, bug report, or feature request.
---

# Issue format

Issues are read by the whole team, including people who are not developers. Anyone should understand what an issue is about and why it matters from its title and top section alone. Technical depth is welcome, but it belongs in its own section at the bottom.

Write in English unless the user asks for another language.

Never create or edit an issue without first showing the user the exact title and body and getting their OK. For the full workflow, use the `create-issue` skill (new issues) or `refine-issue` skill (existing issues) from this plugin.

## The top part

The title and everything above **Technical details** is for everyone:

- **Title:** the problem or outcome as a user would describe it. "Saving fails when a document title has an apostrophe", not "Fix encoding in save handler".
- Short sentences and everyday words. If a technical term can't be avoided, explain it in a few words the first time.
- Describe what users see and experience, not what the code does.
- No file names, function names, code, stack traces, or internal error codes. An error message the user actually sees on screen is fine, quoted.

## Templates

For a **bug**:

```md
## Summary

{2-4 sentences: what is wrong, who it affects, and why it matters.}

## What happens

{What the user experiences, step by step in terms of the app's screens and actions.}

## What should happen

{The expected behavior.}

## Open questions

{Things only the reporter or the team can answer, in plain language.}

## Technical details

{Everything for developers: suspected cause, affected files and components, suggested code changes, logs, related issues or PRs. As deep as needed.}
```

For a **feature, change, or task**:

```md
## Summary

{2-4 sentences: what we want, who it is for, and why it matters.}

## What it should do

{The desired behavior from the user's point of view. A short list works well.}

## Open questions

{Things only the reporter or the team can answer, in plain language.}

## Technical details

{Everything for developers: suggested approach, affected files and components, APIs, open technical questions. As deep as needed.}
```

Omit any section that would be empty rather than padding it, including **Technical details** when there is nothing technical worth saying.
