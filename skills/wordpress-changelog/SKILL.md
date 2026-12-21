---
name: wordpress-changelog
description: Write release entries for a product changelog page on WordPress, in the text format its Custom HTML block reads, ready to paste at the top of the list. Also sets up the block for a new product page from the template.
disable-model-invocation: true
---

# WordPress changelog

A product's changelog page on WordPress is one Custom HTML block: a plain-text release list inside `<script type="text/plain" class="ac-source">`, followed by styles and a small script that turns the list into the styled page. Adding a release means pasting a few lines at the top of that list. The user says which versions and what changed. This skill is the format.

## What to hand back

- **A new release:** only the lines to paste above the newest release, in a code block, one block per language asked for. Not the whole page.
- **A new product page:** a copy of [the template](assets/changelog-block.html) with its sample releases replaced by the real list. If the page isn't English, set the language line too (see Languages).

Leave the styles and script alone unless the user asks for a change to them.

## The format

```
## 2.1.0 | 4 December 2026
New: Export a report as PDF straight from the report page.
Improved: Search is faster on large lists.
Fixed: Saved filters no longer reset when you switch views.
```

- `## version | date` starts a release. The date may be left out (`## 1.0`).
- A line starting with a type word and a colon is an entry. Entries are shown grouped by type, in the order the script sets, whatever order they're written in.
- Any other line becomes a short headline under the version. Use it only for a big release ("Version 2 is here!").
- A line starting with `*` becomes a small footnote, for example to explain an asterisk on an entry.
- One empty line between releases.

## Languages

| Language | Type words | Toggle label | Date |
|---|---|---|---|
| English | `New`, `Improved`, `Fixed` | Earlier versions | 4 December 2026 |
| Norwegian | `Nyhet`, `Forbedret`, `Rettet` | Tidligere versjoner | 4. desember 2026 |

The type words and toggle label are set at the top of the block's script (`TYPES` and `EARLIER`). The words used in the list must match them exactly. Map other words to these: "Updated"/"Oppdatert" becomes Improved/Forbedret, and a "General" line becomes the headline.

When translating, use the product's own UI words for its features. If the product's repository is at hand, look them up in its translation files.

## Writing entries

These go straight to customers.

- Start with what changed, not the type word again: "Improved: Search is faster", never "Improved: Improved search".
- One or two short sentences in plain words. Say what the user notices, not how it was built. No ticket numbers, code names or internal terms.
- No em-dashes. Use a comma, a colon, or two sentences.

## HTML blocks: only when asked

Default to plain entries. Add HTML only when the user asks for something visual for a specific feature, and then keep it to that release.

- A line starting with `<` begins an HTML block. It runs until the next empty line and shows above the release's entries. So it **must not contain empty lines**.
- Reach for the ready-made card first:

  ```
  <div class="ac-card">
    <div class="ac-title">Title</div>
    <p>A sentence or two.</p>
  </div>
  ```

  Optional: an `<img src="..." alt="">` before the title, and an `<a class="ac-button" href="...">` after the text.
- Build something custom only if the user asks for more than a card. Keep its `<style>` inside the HTML block, scope every selector under the block's container id, use `var(--ac-accent)` and `var(--ac-muted)` instead of fixed brand colors, and turn animations off under `prefers-reduced-motion`.

## WordPress gotchas

These broke the page in practice:

- **No ampersand in any code**, in the script or in an HTML block. WordPress rewrites it as `&#038;`, and the script stops with a syntax error, leaving the page empty. Plain release text may contain one, because the script decodes it.
- **No headings in HTML blocks.** The site's table of contents scans the raw block text, so an `<h3>` in a card ends up in the TOC. Card titles are `<div class="ac-title">`.
- The editor canvas shows the block as empty, because it doesn't run scripts. Check with **Preview in new tab** instead. The table of contents follows the last saved version, not the preview.
