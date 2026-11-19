---
name: implement-spec
description: Implement a spec written by to-spec (docs/specs/<name>.md), then close it out - verification steps for the user, lasting decisions into ADRs, and the spec file deleted.
disable-model-invocation: true
---

Implement the spec the user points at (default: the only file in `docs/specs/`; if there are several, ask which).

## Before starting

1. Read the spec. If it has **Open questions**, stop and put them to the user; don't guess.
2. Read `docs/GLOSSARY.md` and any ADRs in `docs/adr/` that cover the area, and use them. If the spec contradicts an ADR, raise it before writing code.
3. Check git history for commits that already implement parts of the spec (the work may span sessions), and continue from there.

## While building

- Follow the spec's **Decisions**. If one turns out wrong or impossible, stop and say so instead of quietly working around it.
- Stay inside the spec. Anything under **Out of scope** stays out.
- Run the project's existing static checks (typecheck, lint, build) as you go, and fix what they report.
- Don't add tests unless the user asks; follow the project's own testing conventions if they exist.

## When done

1. Report what was built in a few sentences, and the spec's **How to verify** steps for the user to check by hand.
2. Once the user confirms it works: if the work produced a decision that clears the ADR bar (hard to reverse, surprising without context, a real trade-off) and isn't recorded yet, offer an ADR.
3. Delete the spec file, so it doesn't outlive the feature. If the feature isn't finished in this session, leave the spec in place; it is deleted when the feature is done, before the PR or merge.
