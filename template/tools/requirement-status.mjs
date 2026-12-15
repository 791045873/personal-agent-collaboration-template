#!/usr/bin/env node
// Versioned requirement index, lifecycle and exact plan-binding validation.
// Zero-install and read-only; no Git repository is required.
import { existsSync, lstatSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { load } from "./vendor/js-yaml.mjs";
import { interpretPlan, scanDocument, TERMINAL } from "./consumer-ledger.mjs";

const REQUIREMENT_PATH = /^docs\/requirements\/([a-z0-9][a-z0-9-]*)\/v(\d{3})\.md$/;
const PLAN_NAME = /^\d{4}-\d{2}-\d{2}-\d{4}-[a-z0-9][a-z0-9-]*-plan\.md$/;
const STATUSES = new Set(["draft", "active", "superseded", "cancelled"]);
const POINTER_FIELDS = new Set(["supersedes", "superseded-by"]);

const slash = (path) => path.split(sep).join("/");
const rel = (root, path) => slash(relative(root, path));
const read = (path) => readFileSync(path, "utf8");

function parseVersion(text, label = "requirement") {
  const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { errors: [`${label}: missing frontmatter`], fm: {}, body: normalized };
  let fm;
  try { fm = load(match[1]); }
  catch (error) { return { errors: [`${label}: invalid frontmatter: ${error.message}`], fm: {}, body: "" }; }
  if (!fm || typeof fm !== "object" || Array.isArray(fm)) return { errors: [`${label}: frontmatter must be a map`], fm: {}, body: "" };
  if (fm.created instanceof Date && !Number.isNaN(fm.created.valueOf())) fm.created = fm.created.toISOString().slice(0, 10);
  const allowed = new Set(["status", "version", "created", "supersedes", "superseded-by"]);
  const errors = Object.keys(fm).filter((key) => !allowed.has(key)).map((key) => `${label}: unknown field ${key}`);
  if (!STATUSES.has(fm.status)) errors.push(`${label}: invalid status`);
  if (!Number.isInteger(fm.version) || fm.version < 1) errors.push(`${label}: invalid version`);
  if (typeof fm.created !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fm.created)) errors.push(`${label}: created must be YYYY-MM-DD`);
  for (const field of POINTER_FIELDS) if (fm[field] !== undefined && (typeof fm[field] !== "string" || !REQUIREMENT_PATH.test(fm[field]))) errors.push(`${label}: invalid ${field} pointer`);
  const body = normalized.slice(match[0].length);
  if (!body.trim()) errors.push(`${label}: empty body`);
  return { fm, body, errors };
}

function requirementPaths(root) {
  const base = join(root, "docs", "requirements");
  if (!existsSync(base) || !statSync(base).isDirectory()) return [];
  return readdirSync(base, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory()) return [];
    const dir = join(base, entry.name);
    return readdirSync(dir, { withFileTypes: true }).filter((file) => file.isFile() && /^v\d+\.md$/.test(file.name))
      .map((file) => `docs/requirements/${entry.name}/${file.name}`);
  });
}

export function readIndex(root) {
  const path = join(root, "docs", "requirements", "README.md");
  if (!existsSync(path) || !statSync(path).isFile()) return { entries: [], errors: ["missing docs/requirements/README.md index"] };
  const lines = read(path).replace(/\r\n?/g, "\n").split("\n");
  const start = lines.findIndex((line) => line === "## Active Versions");
  if (start < 0) return { entries: [], errors: ["requirement index missing ## Active Versions"] };
  const end = lines.findIndex((line, index) => index > start && /^## /.test(line));
  const section = lines.slice(start + 1, end < 0 ? lines.length : end);
  const entries = [], errors = [];
  for (const line of section) {
    if (!line.startsWith("|")) continue;
    if (/^\|\s*Topic\s*\|\s*Active requirement\s*\|$/.test(line) || /^\|\s*-+\s*\|\s*-+\s*\|$/.test(line)) continue;
    const match = line.match(/^\|\s*`([a-z0-9][a-z0-9-]*)`\s*\|\s*\[v(\d{3})\]\(([^)]+)\)\s*\|\s*$/);
    if (!match) { errors.push(`invalid active-index row: ${line}`); continue; }
    const expected = `${match[1]}/v${match[2]}.md`;
    if (match[3] !== expected) errors.push(`active-index alias or mismatched target: ${match[3]}`);
    entries.push({ topic: match[1], version: Number(match[2]), path: `docs/requirements/${expected}` });
  }
  const seen = new Set();
  for (const entry of entries) {
    if (seen.has(entry.topic)) errors.push(`duplicate active-index topic: ${entry.topic}`);
    seen.add(entry.topic);
  }
  return { entries, errors };
}

export function validateRequirements(root) {
  const errors = [], versions = new Map();
  const index = readIndex(root);
  errors.push(...index.errors);
  for (const path of requirementPaths(root)) {
    const match = path.match(REQUIREMENT_PATH);
    if (!match) { errors.push(`${path}: version filename must be vNNN.md`); continue; }
    const full = join(root, ...path.split("/"));
    if (lstatSync(full).isSymbolicLink()) { errors.push(`${path}: symbolic-link aliases are forbidden`); continue; }
    const parsed = parseVersion(read(full), path);
    errors.push(...parsed.errors);
    if (parsed.fm.version !== Number(match[2])) errors.push(`${path}: frontmatter version does not match filename`);
    versions.set(path, { path, topic: match[1], number: Number(match[2]), ...parsed });
  }
  for (const item of versions.values()) {
    const { fm, path, topic, number } = item;
    for (const field of POINTER_FIELDS) {
      const pointer = fm[field];
      if (!pointer) continue;
      const target = versions.get(pointer);
      if (!target) { errors.push(`${path}: dangling ${field}: ${pointer}`); continue; }
      if (target.topic !== topic || target.number === number) errors.push(`${path}: ${field} must name another version in the same topic`);
      if (field === "supersedes" && target.number >= number) errors.push(`${path}: supersedes must name an older version`);
      if (field === "superseded-by" && target.number <= number) errors.push(`${path}: superseded-by must name a newer version`);
      if (field === "supersedes" && fm.status === "superseded" && target.fm["superseded-by"] !== path) errors.push(`${path}: supersession back-pointer missing`);
      if (field === "superseded-by" && target.fm.supersedes !== path) errors.push(`${path}: successor supersedes back-pointer missing`);
    }
    if (fm.status !== "superseded" && fm["superseded-by"]) errors.push(`${path}: superseded-by is valid only on superseded versions`);
    if (fm.status === "superseded" && !fm["superseded-by"]) errors.push(`${path}: superseded version requires superseded-by`);
  }
  const active = [...versions.values()].filter((item) => item.fm.status === "active");
  const activeByTopic = new Map();
  for (const item of active) {
    if (activeByTopic.has(item.topic)) errors.push(`duplicate active versions: ${item.topic}`);
    else activeByTopic.set(item.topic, item);
  }
  const indexed = new Map(index.entries.map((entry) => [entry.topic, entry]));
  for (const [topic, item] of activeByTopic) {
    if (indexed.get(topic)?.path !== item.path) errors.push(`active version missing from current index: ${item.path}`);
  }
  for (const entry of index.entries) {
    const item = versions.get(entry.path);
    if (!item) errors.push(`active-index target missing: ${entry.path}`);
    else if (item.fm.status !== "active") errors.push(`active-index target is ${item.fm.status}: ${entry.path}`);
  }
  return { errors: [...new Set(errors)], versions, index, activeByTopic };
}

function reconciliation(doc, ledger) {
  const rows = doc.sections.get("Requirement Reconciliation") || [];
  const decisions = rows.filter(({ line }) => /^- Decision: /.test(line)).map(({ line }) => line.slice(12).trim());
  const authority = rows.filter(({ line }) => /^- Authority: \S+/.test(line));
  const errors = [];
  if (decisions.length !== 1 || !["continue-original", "revise-and-re-review", "supersede-with-successor"].includes(decisions[0])) errors.push("reconciliation requires exactly one supported Decision");
  if (authority.length !== 1) errors.push("reconciliation requires one human Authority");
  if (decisions[0] === "revise-and-re-review") {
    const reviewIds = rows.map(({ line }) => line.match(/^- Review: (#[A-Za-z0-9_-]+)$/)?.[1]).filter(Boolean);
    if (reviewIds.length !== 1 || !ledger.review.accepted || reviewIds[0] !== ledger.review.latest?.id) errors.push("revise-and-re-review requires the latest accepted independent Review receipt");
  }
  if (decisions[0] === "supersede-with-successor") {
    const successors = rows.map(({ line }) => line.match(/^- Successor: (docs\/plans\/\S+\.md)$/)?.[1]).filter(Boolean);
    if (successors.length !== 1) errors.push("supersede-with-successor requires one flat Successor plan");
  }
  return errors;
}

export function validatePlanBinding(planPath, root, { requirements = validateRequirements(root) } = {}) {
  const path = rel(root, planPath), errors = [];
  let text;
  try { text = read(planPath); }
  catch { return { errors: [`cannot read plan: ${path}`], category: "unreadable" }; }
  const doc = scanDocument(text), ledger = interpretPlan(text), fm = doc.fm;
  if (typeof fm.requirement !== "string" || !fm.requirement.trim()) return { errors: ["missing exact requirement version binding"], category: "invalid", ledger };
  if (fm.mission !== undefined || fm["work-item"] !== undefined) errors.push("new-schema plans forbid mission/work-item fields");
  if (dirname(path) !== "docs/plans" || !PLAN_NAME.test(basename(path))) errors.push("new plans must be flat dated files under docs/plans/");
  if (!REQUIREMENT_PATH.test(fm.requirement)) errors.push("requirement must be an exact docs/requirements/<topic>/vNNN.md path");
  if (!["draft", "active", "held", ...TERMINAL].includes(fm.status)) errors.push("new-schema status must be draft/active/held/cancelled/superseded/deferred");
  if (TERMINAL.includes(fm.status)) return { errors, category: "terminal", ledger };
  const item = requirements.versions.get(fm.requirement);
  if (!item) errors.push(`bound requirement missing or invalid: ${fm.requirement}`);
  else {
    const full = join(root, ...fm.requirement.split("/"));
    if (!existsSync(full) || !statSync(full).isFile() || lstatSync(full).isSymbolicLink()) errors.push(`bound requirement is not a regular file: ${fm.requirement}`);
  }
  const completed = ledger.deliveryReady;
  if (fm.status === "draft") {
    if (!item || item.fm.status !== "active") errors.push("new draft requires an active requirement");
    else if (requirements.index.entries.find((entry) => entry.topic === item.topic)?.path !== item.path) errors.push("new draft requires the current indexed requirement");
  } else if (["active", "held"].includes(fm.status) && !completed) {
    if (!item) {
      // The missing binding above is sufficient; no reconciliation can invent a baseline.
    } else if (item.fm.status === "superseded") errors.push(...reconciliation(doc, ledger));
    else if (item.fm.status !== "active") errors.push(`in-flight plan bound to non-active/non-superseded requirement: ${item.fm.status}`);
  } else if (completed && item && !["active", "superseded"].includes(item.fm.status)) {
    errors.push("completed history may retain only active or superseded requirement bindings");
  }
  return { errors: [...new Set(errors)], category: completed ? "completed" : "new-schema", ledger };
}

export function validateLifecycleTransition(beforeText, afterText) {
  const before = parseVersion(beforeText, "before"), after = parseVersion(afterText, "after");
  const errors = [...before.errors, ...after.errors];
  if (errors.length) return [...new Set(errors)];
  const a = before.fm, b = after.fm;
  if (a.status === "draft" && b.status === "draft") return [];
  for (const field of ["version", "created", "supersedes"]) if (!isDeepStrictEqual(a[field], b[field])) errors.push(`immutable field changed: ${field}`);
  if (before.body !== after.body) errors.push("confirmed requirement body is immutable");
  const changed = Object.keys({ ...a, ...b }).filter((key) => !isDeepStrictEqual(a[key], b[key]));
  if (a.status === "draft" && b.status === "active") {
    for (const key of changed) if (!["status", "superseded-by"].includes(key)) errors.push(`activation changes forbidden field: ${key}`);
    if (b["superseded-by"]) errors.push("active version cannot carry superseded-by");
  } else if (a.status === "active" && b.status === "superseded") {
    for (const key of changed) if (!["status", "superseded-by"].includes(key)) errors.push(`supersession changes forbidden field: ${key}`);
    if (!b["superseded-by"]) errors.push("supersession requires superseded-by");
  } else if (["draft", "active"].includes(a.status) && b.status === "cancelled") {
    for (const key of changed) if (key !== "status") errors.push(`cancellation changes forbidden field: ${key}`);
  } else if (!(a.status === b.status && changed.length === 0)) errors.push(`illegal requirement transition: ${a.status} -> ${b.status}`);
  return [...new Set(errors)];
}

function collectPlans(root) {
  const base = join(root, "docs", "plans");
  if (!existsSync(base)) return [];
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : entry.isFile() && entry.name.endsWith(".md") && !["README.md", "index.md"].includes(entry.name) ? [full] : [];
  });
  return walk(base);
}

export function validateRepository(root) {
  const requirements = validateRequirements(root), errors = requirements.errors.map((error) => `requirement: ${error}`);
  for (const plan of collectPlans(root)) for (const error of validatePlanBinding(plan, root, { requirements }).errors) errors.push(`${rel(root, plan)}: ${error}`);
  return { errors: [...new Set(errors)], requirements };
}

function main() {
  const args = process.argv.slice(2), root = resolve(process.env.AGE_REPO_ROOT || process.cwd());
  let result;
  if (args[0] === "--transition" && args.length === 3) {
    const errors = validateLifecycleTransition(read(args[1]), read(args[2]));
    result = { errors };
  } else if (args[0] === "--requirements" && args.length === 1) result = validateRequirements(root);
  else if (args[0] === "--plan" && args.length === 2) result = validatePlanBinding(resolve(args[1]), root);
  else if (args[0] === "--check" && args.length === 1) result = validateRepository(root);
  else {
    console.error("usage: requirement-status.mjs --check | --requirements | --plan <plan.md> | --transition <before.md> <after.md>");
    process.exitCode = 2;
    return;
  }
  for (const error of result.errors) console.error(`FAIL: ${error}`);
  console.log(result.errors.length ? `requirement-status: ${result.errors.length} error(s)` : "requirement-status: PASS");
  process.exitCode = result.errors.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
