# ADR format

ADRs live in `docs/adr/`, numbered sequentially: `0001-slug.md`, `0002-slug.md`. Find the highest existing number and add one.

## Template

```md
# {Short title of the decision}

{1-3 sentences: the context, what we decided, and why.}
```

That's it. An ADR can be a single paragraph. The value is in recording that a decision was made and why, not in filling out sections.

## Optional sections

Only when they add real value; most ADRs won't need them.

- **Status** frontmatter (`proposed | accepted | superseded by ADR-NNNN`): when a decision gets revisited.
- **Considered options**: when the rejected alternatives are worth remembering.
- **Consequences**: when non-obvious downstream effects need calling out.

## What qualifies

All three must hold: hard to reverse, surprising without context, a real trade-off. Typical examples:

- **Architectural shape.** "The app calls Graph directly from the client; there is no backend."
- **Technology choices with lock-in.** Data store, auth model, hosting target. Not every library, just the ones that would take weeks to swap.
- **Boundary and scope decisions.** "User data is read from Entra ID on demand, never copied." The explicit no's are as valuable as the yes's.
- **Deliberate deviations from the obvious path.** Anything a reasonable reader would assume the opposite of. These stop the next person from "fixing" something deliberate.
- **Constraints not visible in the code.** "Must work with delegated permissions only, because customers won't grant application permissions."
- **Non-obvious rejected alternatives.** If one option lost for subtle reasons, record it, or it will be suggested again in six months.

## Superseding

When a decision changes, write a new ADR and mark the old one `superseded by ADR-NNNN` rather than rewriting it.
