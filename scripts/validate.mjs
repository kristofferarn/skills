#!/usr/bin/env node
// Validates the skills under skills/. No dependencies.
// Manifests are covered by `claude plugin validate .`.
// Usage: node scripts/validate.mjs

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const errors = [];
const err = (msg) => errors.push(msg);

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Minimal parser for flat "key: value" frontmatter.
function parseFrontmatter(file) {
  const text = readFileSync(file, "utf8");
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---", 4);
  if (end === -1) return null;
  const fields = {};
  for (const line of text.slice(4, end).split("\n")) {
    if (!line.trim() || line.startsWith("#") || /^\s/.test(line)) continue;
    const m = line.match(/^([A-Za-z][A-Za-z0-9-]*):\s*(.*)$/);
    if (!m) return null;
    fields[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return fields;
}

function walk(dir, fn) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, fn);
    else fn(p);
  }
}

// --- skills ---------------------------------------------------------------
let count = 0;
for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const skillMd = join(skillsDir, entry.name, "SKILL.md");
  if (!existsSync(skillMd)) {
    err(`skills/${entry.name}: missing SKILL.md`);
    continue;
  }
  const fm = parseFrontmatter(skillMd);
  if (!fm) {
    err(`skills/${entry.name}/SKILL.md: invalid or missing YAML frontmatter`);
    continue;
  }
  const { name, description } = fm;
  if (!name) err(`skills/${entry.name}/SKILL.md: missing "name"`);
  if (!description) err(`skills/${entry.name}/SKILL.md: missing "description"`);
  if (name && !NAME_RE.test(name)) err(`skills/${entry.name}: name "${name}" is not lowercase kebab-case`);
  if (name && name.length > 64) err(`skills/${entry.name}: name exceeds 64 characters`);
  if (name && name !== entry.name) err(`skills/${entry.name}: directory name does not match name "${name}"`);
  if (description && description.length > 1024) err(`skills/${entry.name}: description exceeds 1024 characters`);
  count++;
}

// --- relative links in skill markdown --------------------------------------
walk(skillsDir, (file) => {
  if (!file.endsWith(".md")) return;
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const target = m[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = join(dirname(file), target.split("#")[0]);
    if (!existsSync(resolved)) err(`${relative(root, file)}: broken relative link "${target}"`);
  }
});

// --- stray SKILL.md outside skills/ ----------------------------------------
walk(root, (file) => {
  if (!file.endsWith("/SKILL.md")) return;
  const rel = relative(root, file);
  if (!rel.startsWith("skills/")) err(`${rel}: SKILL.md outside skills/ could ship by accident`);
});

if (errors.length) {
  console.error(`✗ ${errors.length} problem${errors.length === 1 ? "" : "s"}:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${count} skill${count === 1 ? "" : "s"} valid`);
