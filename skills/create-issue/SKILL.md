---
name: create-issue
description: Create a new GitHub issue the whole team can read - gather the facts, draft it in the team's issue format, get approval, then create it with gh. Use when asked to create, file, open, or write up a new issue, bug report, or feature request.
---

# Create issue

Load the `issue-format` skill from this plugin and follow it for all issue text.

1. **Gather the facts yourself.** Look up what you need in the code, the conversation, or the app (use a sub-agent for broad searches). Ask the user only for what you can't find out.
2. **Draft the issue**: title and body, following `issue-format`.
3. **Show the draft** and wait for the user's OK. Revise until they approve. Never create an issue without approval.
4. **Create it** with `gh issue create --title "<title>" --body-file <file>`, writing the body to a temporary file outside the repository. Add labels, assignees, or a milestone only if the user asks. Report the issue's link.
