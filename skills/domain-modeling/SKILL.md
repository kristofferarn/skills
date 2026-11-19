---
name: domain-modeling
description: Build and sharpen a project's domain model in docs/GLOSSARY.md and decision records in docs/adr/. Use when discussing project terminology, writing or editing the glossary or an ADR, or before changing a design decision in a project that has docs/adr/.
---

# Domain modeling

Actively build and sharpen the project's domain model as you design: challenge terms, invent edge-case scenarios, and write the glossary and decisions down the moment they settle. Merely reading the glossary for vocabulary is not this skill; this is for when the model is changing.

## Where things live

```
docs/
├── GLOSSARY.md
└── adr/
    ├── 0001-client-side-graph-calls.md
    └── 0002-sharepoint-list-as-store.md
```

Create files lazily, only when there is something to write: `docs/GLOSSARY.md` when the first term is resolved, `docs/adr/` when the first ADR is accepted. If the project keeps a glossary or ADRs somewhere else already, use that location instead.

## Read existing decisions first

Before proposing a change in an area, check `docs/adr/` for a decision that covers it. If what you're about to suggest contradicts an ADR, say so and quote it: "ADR 0002 chose a SharePoint list as the store because X. Your change moves it to Dataverse. Supersede the ADR, or rethink?" Don't silently override a recorded decision.

## During the session

**Challenge against the glossary.** When the user uses a term that conflicts with `docs/GLOSSARY.md`, call it out immediately: "The glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"

**Sharpen fuzzy language.** When a term is vague or overloaded, propose a precise one: "You're saying 'account': do you mean the Tenant or the User? Those are different things."

**Use concrete scenarios.** When relationships between concepts come up, stress-test them with specific scenarios that probe the edges and force precise boundaries.

**Cross-reference with code.** When the user states how something works, check whether the code agrees, and surface contradictions: "The code archives whole Projects, but you just said single Tasks can be archived. Which is right?"

**Update the glossary inline.** When a term is resolved, write it to `docs/GLOSSARY.md` right away, in the format in [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md). Don't batch. The glossary holds no implementation details: it's not a spec or a scratch pad.

**Offer ADRs sparingly.** Only offer one when all three are true:

1. **Hard to reverse**: changing your mind later has a meaningful cost.
2. **Surprising without context**: a future reader would wonder why it was done this way.
3. **A real trade-off**: there were genuine alternatives and one was picked for specific reasons.

If any is missing, skip it. Ask before writing one, and use the format in [ADR-FORMAT.md](ADR-FORMAT.md).
