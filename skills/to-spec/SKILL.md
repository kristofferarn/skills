---
name: to-spec
description: Turn the current conversation (typically a finished grilling session) into a concise spec file in docs/specs/, so implementation can start from the spec alone after the context is compacted or cleared. No interview, just synthesis of what was already discussed.
disable-model-invocation: true
---

Write down what the conversation has settled, so that a fresh agent with nothing but the spec and the repo can implement it. Do NOT interview the user; synthesize what you already know.

## Process

1. If you haven't already, explore the parts of the repo the change touches (use a sub-agent to keep this context clean). Use the vocabulary from `docs/GLOSSARY.md` if it exists, and respect any ADRs in `docs/adr/` that cover the area.
2. Write the spec to `docs/specs/<short-slug>.md` using the template below, keeping the note at the top verbatim. Create the folder if needed. The spec is a working file: it may be committed while the feature is in progress, but it is deleted before the feature is merged.
3. Tell the user the path, and list any open questions the spec records. Nothing else: don't repeat the spec in chat.

## Rules

- **Concise.** Every line should be something the implementer needs. No padding, no restating the same point in another section.
- **Only what was settled.** Don't invent decisions the conversation didn't make. If something is still undecided, put it under Open questions instead of guessing.
- **Self-contained.** The reader won't have this conversation. Spell out anything that was agreed implicitly or in passing, including the reasons where they'd stop someone from "fixing" a deliberate choice.

## Template

```md
# {Feature name}

> Working spec, not documentation. Delete this file before the feature is
> merged or opened as a PR, after moving any lasting decision into
> `docs/adr/`. Implement with `/implement-spec`.

## Problem

{The problem from the user's perspective, in a few sentences.}

## Solution

{What we're building, from the user's perspective, in a few sentences.}

## Behavior

{Numbered list of what it must do, including the edge cases settled in the conversation. One line each where possible.}

## Decisions

{Implementation decisions and their reasons: approach, data shape, APIs and permissions used, components or modules affected, constraints. Point at the main places in the code where it helps; skip line-level detail.}

## How to verify

{Steps to check by hand that it works, including the edge cases above.}

## Out of scope

{What we explicitly decided not to do.}

## Open questions

{Anything unresolved. Omit the section if there are none.}
```
