#!/usr/bin/env node
// Validates the skill library and distribution manifests. No dependencies.
// Usage: node scripts/validate.mjs

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const err = (msg) => errors.push(msg);

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Minimal parser for the flat "key: value" frontmatter this repo allows.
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

// --- production skills ---------------------------------------------------
const skillsDir = join(root, "skills");
const seen = new Set();
if (!existsSync(skillsDir)) err("skills/ directory is missing");
for (const entry of existsSync(skillsDir) ? readdirSync(skillsDir, { withFileTypes: true }) : []) {
  if (!entry.isDirectory()) {
    if (entry.name !== "README.md") err(`skills/${entry.name}: only skill directories belong directly under skills/`);
    continue;
  }
  const dir = join(skillsDir, entry.name);
  const skillMd = join(dir, "SKILL.md");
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
  if (!name) err(`skills/${entry.name}/SKILL.md: missing required "name"`);
  if (!description) err(`skills/${entry.name}/SKILL.md: missing required "description"`);
  if (name && !NAME_RE.test(name)) err(`skills/${entry.name}: name "${name}" is not lowercase kebab-case`);
  if (name && name.length > 64) err(`skills/${entry.name}: name exceeds 64 characters`);
  if (name && name !== entry.name) err(`skills/${entry.name}: directory name does not match skill name "${name}"`);
  if (description && description.length > 1024) err(`skills/${entry.name}: description exceeds 1024 characters`);
  if (name) {
    if (seen.has(name)) err(`duplicate skill name "${name}"`);
    seen.add(name);
  }
}

// --- relative links in skill markdown ------------------------------------
function walk(dir, fn) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, fn);
    else fn(p);
  }
}

if (existsSync(skillsDir)) {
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
}

// --- stray skills outside skills/ and workbench/ --------------------------
walk(root, (file) => {
  if (!file.endsWith("/SKILL.md")) return;
  const rel = relative(root, file);
  if (!rel.startsWith("skills/") && !rel.startsWith("workbench/")) {
    err(`${rel}: SKILL.md outside skills/ and workbench/ — installers may ship it by accident`);
  }
});

// --- manifests ------------------------------------------------------------
function readJson(rel) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    err(`${rel} is missing`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(p, "utf8"));
  } catch (e) {
    err(`${rel}: invalid JSON (${e.message})`);
    return null;
  }
}

const claudePlugin = readJson(".claude-plugin/plugin.json");
const claudeMarket = readJson(".claude-plugin/marketplace.json");
const codexPlugin = readJson(".codex-plugin/plugin.json");
const codexMarket = readJson(".agents/plugins/marketplace.json");

if (claudePlugin && !claudePlugin.name) err(".claude-plugin/plugin.json: missing name");
if (claudeMarket) {
  if (!claudeMarket.name || !claudeMarket.owner) err(".claude-plugin/marketplace.json: missing name or owner");
  if (!Array.isArray(claudeMarket.plugins) || !claudeMarket.plugins.length) {
    err(".claude-plugin/marketplace.json: plugins must be a non-empty array");
  } else {
    for (const p of claudeMarket.plugins) {
      if (!p.name || !p.source) err(`.claude-plugin/marketplace.json: plugin entry needs name and source`);
    }
    if (claudePlugin && !claudeMarket.plugins.some((p) => p.name === claudePlugin.name)) {
      err(".claude-plugin/marketplace.json: does not list the plugin declared in plugin.json");
    }
  }
}
if (codexPlugin) {
  for (const field of ["name", "version", "description", "skills"]) {
    if (!codexPlugin[field]) err(`.codex-plugin/plugin.json: missing ${field}`);
  }
  if (typeof codexPlugin.skills === "string") {
    const p = join(root, codexPlugin.skills);
    if (!existsSync(p) || !statSync(p).isDirectory()) {
      err(`.codex-plugin/plugin.json: skills path "${codexPlugin.skills}" is not a directory`);
    }
  } else if (codexPlugin.skills) {
    err(".codex-plugin/plugin.json: skills must be a single path string (Codex rejects arrays)");
  }
}
if (codexMarket) {
  if (!codexMarket.name) err(".agents/plugins/marketplace.json: missing name");
  if (!Array.isArray(codexMarket.plugins) || !codexMarket.plugins.length) {
    err(".agents/plugins/marketplace.json: plugins must be a non-empty array");
  } else if (codexPlugin && !codexMarket.plugins.some((p) => p.name === codexPlugin.name)) {
    err(".agents/plugins/marketplace.json: does not list the plugin declared in .codex-plugin/plugin.json");
  }
}
if (claudePlugin?.version && codexPlugin?.version && claudePlugin.version !== codexPlugin.version) {
  err(`version drift: .claude-plugin/plugin.json has ${claudePlugin.version}, .codex-plugin/plugin.json has ${codexPlugin.version}`);
}

// --- report ---------------------------------------------------------------
if (errors.length) {
  console.error(`✗ ${errors.length} problem${errors.length === 1 ? "" : "s"}:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${seen.size} production skill${seen.size === 1 ? "" : "s"} and all manifests valid`);
