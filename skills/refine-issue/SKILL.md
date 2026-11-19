---
name: refine-issue
description: Rewrite an existing GitHub issue into the team's issue format - investigate the code and app to fill in what's missing, keep everything the reporter said, get approval, then update the issue. Use when asked to refine, improve, clean up, flesh out, or reformat an issue (e.g. "refine #42").
---

# Refine issue

Existing issues come in any shape: a single line from a non-developer, or a long agent-written wall of jargon. Turn the issue into one the whole team can read and a developer can act on.

Load the `issue-format` skill from this plugin and follow it for all issue text.

1. **Read the issue** with its comments: `gh issue view <number> --comments`. Note screenshots and links; mention any you couldn't open.
2. **Work out what the reporter means.** Keep every fact, example, and request they gave, even when you restate it more plainly. Don't change what is being asked for. If the original is unclear in a way that changes the issue, ask the user before going further.
3. **Investigate** to fill the gaps: find the relevant code, the likely cause of a bug, and what a fix or feature would touch (use a sub-agent for this to keep the context clean). That goes under **Technical details**. What only the reporter or team can answer goes under **Open questions**, not guessed.
4. **Show the rewritten title and body** and wait for the user's OK. Revise until they approve. Never edit the issue without approval.
5. **Update it** with `gh issue edit <number> --title "<title>" --body-file <file>`, writing the body to a temporary file outside the repository. Leave labels, assignees, and comments alone unless the user asks. Report the issue's link.
