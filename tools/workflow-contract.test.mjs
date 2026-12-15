// Current source and copied-template instruction contract; no host or engine simulation.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { copyTemplate, listFiles, PAYLOAD_ORACLE } from "./template-test-fixture.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const text = (path) => readFileSync(join(root, path), "utf8");
const retired = /attractor|roadmap|worktree|commit-plan|host[- ]goal|accepted-plan.{0,40}payload|current-payload|payload=</i;
const CLOSURE_READY_LINE = /^closure-ready$/m;
const NOT_CLOSURE_READY_LINE = /^not closure-ready$/m;
const planGuide = "template/docs/guides/plan-authoring-and-execution.md";
const requirementGuide = "template/docs/guides/requirements-synthesis.md";
function put(dir, file, content) {
  mkdirSync(dirname(join(dir, file)), { recursive: true });
  writeFileSync(join(dir, file), content);
}
function run(dir, args) {
  return spawnSync(process.execPath, args, { cwd: dir, encoding: "utf8", timeout: 120000,
    env: { ...process.env, AGE_REPO_ROOT: "", NODE_OPTIONS: "", AGE_ACTIVE_DOC_ROOTS: "", AGE_ACTIVE_DOC_FILES: "" } });
}
function copyFixture(t) {
  mkdirSync(join(root, "_tmp", "workflow-consumer"), { recursive: true });
  const target = mkdtempSync(join(root, "_tmp", "workflow-consumer", "case-"));
  t.after(() => rmSync(target, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 }));
  assert.deepEqual(copyTemplate(join(root, "template"), target), []);
  return target;
}

test("versioned-requirement independent workflow is discoverable and packaged", () => {
  for (const path of ["AGENTS.md", "template/AGENTS.md", "docs/index.md", "template/docs/index.md", "template/START-HERE-after-copy.md", "README.md", "README.zh.md", "template/docs/guides/README.md"]) {
    const content = text(path);
    assert.ok(content.includes("plan-authoring-and-execution.md"), path);
    assert.ok(!retired.test(content), `${path}: retired instruction`);
  }
  for (const path of [planGuide.replace("template/", ""), requirementGuide.replace("template/", ""), "tools/requirement-status.mjs", "tools/consumer-ledger.mjs", "tools/plan-status.mjs", "tools/vendor/js-yaml.mjs", "docs/requirements/README.md"]) {
    assert.ok(PAYLOAD_ORACLE.includes(path), path);
    assert.ok(existsSync(join(root, "template", path)), path);
  }
  for (const path of ["tools/commit-plan.mjs", "docs/guides/roadmap-goal-execution.md", "docs/guides/roadmap-authoring.md", "docs/guides/parallel-roadmap-execution.md", "docs/skills/common/age-practice-gap-audit-prompt.md"]) {
    assert.ok(!PAYLOAD_ORACLE.includes(path), path);
  }
});

test("root and consumer routers retain identical mandatory controls", () => {
  for (const path of ["AGENTS.md", "template/AGENTS.md", planGuide, "template/docs/guides/application-development-workflow.md", "template/docs/guides/log-writing.md"]) {
    const content = text(path);
    const tokens = path.endsWith("log-writing.md") ? ["verification", "docs/logs/"] : ["independent", "verification", "docs/logs/"];
    for (const token of tokens) assert.ok(content.toLowerCase().includes(token.toLowerCase()), `${path}: ${token}`);
  }
  assert.match(text("template/docs/context/ai-autonomy-policy.md"), /never substitute for acceptance/);
  assert.match(text("docs/context/ai-autonomy-policy.md"), /Cold replay and self-review never substitute/);
  assert.match(text("template/docs/skills/common/closure-audit-prompt.md"), /distinct from the executor and draft reviewer/);
  assert.ok(!/writeFile|appendFile/.test(text("template/tools/consumer-ledger.mjs")), "ledger does not write task documents");
  assert.ok(!/from ["'].*mission-driver/.test(text("template/tools/consumer-ledger.mjs")), "standalone imports");
});

test("current source skills cannot hide retired content outside the copied-template scan", () => {
  assert.equal(existsSync(join(root, "template/docs/skills/common/age-practice-gap-audit-prompt.md")), false);
  for (const path of listFiles(join(root, "template/docs/skills"))) {
    if (!path.endsWith(".md")) continue;
    assert.ok(!retired.test(text(`template/docs/skills/${path}`)), `template/docs/skills/${path}: retired instruction`);
  }
  assert.ok(!text("template/docs/skills/README.md").includes("age-practice-gap"));
});

test("source tree excludes retired runtime and corpus while preserving current records", () => {
  const absent = [
    "tools/mission-driver", "tools/mission-driver.sh", "missions", "plugin", "verify-age.sh", "DEVELOPMENT.md", ".githooks",
    "tools/audit", "tools/commit-plan.mjs", "tools/commit-plan.test.mjs", "tools/check-duplicates.mjs", "tools/jscpd.config.json",
    "tools/check-oversized-code-files.mjs", "tools/check-lessons-and-bugs.py", "tools/.prettierignore", "tools/.prettierrc",
    "tools/package.json", "tools/pnpm-workspace.yaml", "tools/pnpm-lock.yaml", "install-age.sh", "install-age.cmd", "install-age.manifest",
    "tools/install-age.mjs", "tools/age-drift.mjs", "tools/install-age.test.mjs", "tools/install-age.integration.test.mjs", "tools/check-install-age.sh",
    ".github/workflows/age-ci.yml", ".github/workflows/web-dist-check.yml", "docs/roadmaps", "docs/articles",
    "docs/design/age-autonomy", "docs/design/dsh-plugin-integration.md", "docs/design/dsh-routing-with-failover.md",
    "docs/design/multi-plugin-dsh-architecture.md", "docs/architecture/mission-driver-baseline.md", "docs/architecture/dsh-plugin-packaging.md",
    "docs/plans/age-autonomy", "docs/plans/dsh-plugin", "docs/plans/mission-driver-actionable-fixes",
    "docs/plans/mission-driver-convergence", "docs/plans/mission-driver-draft-robustness", "docs/plans/mission-driver-step-audit",
    "docs/plans/multi-plugin-dsh", "docs/plans/template-consumer", "docs/plans/2026-07-27-0000-template-realproject-split-plan.md",
    "docs/audits/dsh-plugin", "docs/analysis/dsh-plugins", "docs/analysis/dsh-plugin-survey",
    "docs/discussions/2026-08-24-age-autonomy-design-independent-grill.md", "docs/testing/2026",
    "docs/logs/2026/11-30.md", "docs/requirements/product-baseline.md", "docs/bugs/2026-08-23-monitor-native-log-naming.md",
    "docs/references/dsh-plugin-development-guide.md", "docs/references/dsh-internals-guide.md",
    "docs/references/dsh-extensibility-directions.md", "docs/references/context-profile.json",
    "docs/examples/complete-small-app-walkthrough.md", "docs/examples/2026-05-21-1030-feature-plan.example.md",
    "docs/retrospectives/template-design-decisions.md", "docs/guides", "docs/skills", ".agents",
  ];
  for (const path of absent) assert.equal(existsSync(join(root, path)), false, `retired/duplicate path remains: ${path}`);
  const preserved = [
    "docs/plans/2026-12-09-0100-personal-template-only-cleanup-plan.md",
    "docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md",
    "docs/plans/2026-12-09-0200-agent-copy-template-plan.md",
    "docs/requirements/personal-collaboration-template/v001.md", "docs/requirements/personal-collaboration-template/v002.md",
    "docs/requirements/personal-collaboration-template/v003.md",
    "docs/logs/2026/12-09.md", "docs/bugs/2026-11-17-0200-consumer-install-safety.md",
    "docs/bugs/2026-11-17-0210-consumer-plan-delivery.md", "docs/bugs/2026-11-17-0220-consumer-guard-false-greens.md",
    "docs/bugs/2026-12-09-0000-reviewer-executor-independence-bypass.md",
    "template/docs/plans/README.md", "template/docs/logs/index.md", "docs/references/README.md", "docs/references/playwright-e2e-guide.md",
    "docs/examples/README.md", "docs/retrospectives/README.md", "docs/retrospectives/00-retrospective-writing-guide.md",
    "docs/archive/README.md", "template/docs/audits/README.md", "template/docs/analysis/README.md", "template/docs/lessons/README.md",
    "template/.githooks/pre-commit", ".github/workflows/consumer-contract.yml", ".github/workflows/release.yml",
  ];
  for (const path of preserved) assert.equal(existsSync(join(root, path)), true, `preserved path missing: ${path}`);
});

test("fresh copied instructions contain no retired workflow rules or source records", (t) => {
  const target = copyFixture(t);
  for (const path of listFiles(target)) {
    const full = join(target, path);
    if (!statSync(full).isFile() || !/\.md$/.test(full)) continue;
    assert.ok(!retired.test(readFileSync(full, "utf8")), `${relative(target, full)}: retired instruction`);
  }
  for (const path of ["docs/roadmaps", "tools/commit-plan.mjs", "tools/mission-driver", "missions", ".github", ".age-origin.json"]) assert.equal(existsSync(join(target, path)), false, path);
  assert.ok(readFileSync(join(target, "docs/requirements/README.md"), "utf8").includes("## Active Versions"));
});

test("copied template completes requirement-to-closure without Git metadata", (t) => {
  const target = copyFixture(t);
  assert.equal(existsSync(join(target, ".git")), false);
  put(target, "docs/requirements/orders/v001.md", "---\nstatus: active\nversion: 1\ncreated: 2026-12-09\n---\n# Orders Requirement\n\nAccept independent closure without Git.\n");
  put(target, "docs/requirements/README.md", "# Requirements Index\n\n## Active Versions\n\n| Topic | Active requirement |\n| --- | --- |\n| `orders` | [v001](orders/v001.md) |\n");
  const review = "#review-run-orders-1-aabbccdd", audit = "#audit-run-orders-1-aabbccdd";
  put(target, "docs/plans/2026-12-09-0100-orders-plan.md", `---\nstatus: active\nrequirement: docs/requirements/orders/v001.md\nverify: [test]\n---\n# Orders\n## Phase 1 — Result\n- [x] Add: behavior\n## Phase 2 — Proof\n- [x] Proof: tests\n## Execution\n- Executor: ses_execute\n## Draft Review Record\n- dispatch review ${review} to ses_review\n- 2026-12-09：iteration 1，共识 pass ${review}\n## Verification\n- pass test run exit=0\n## Closure\n- dispatch audit ${audit} to ses_audit\n- accepted ${audit}: independent no-Git acceptance\n`);
  const requirements = run(target, ["tools/requirement-status.mjs", "--check"]);
  assert.equal(requirements.status, 0, requirements.stdout + requirements.stderr);
  const closure = run(target, ["tools/plan-status.mjs", "--check", "docs/plans/2026-12-09-0100-orders-plan.md"]);
  assert.equal(closure.status, 0, closure.stdout + closure.stderr);
  assert.match(closure.stdout, CLOSURE_READY_LINE);
  assert.doesNotMatch(closure.stdout, NOT_CLOSURE_READY_LINE);
  assert.ok(!/payload|commit|worktree/i.test(closure.stdout));

  const planPath = "docs/plans/2026-12-09-0100-orders-plan.md";
  const original = readFileSync(join(target, planPath), "utf8");
  put(target, planPath, original.replace("to ses_review", "to ses_execute"));
  const reused = run(target, ["tools/plan-status.mjs", "--check", planPath]);
  assert.equal(reused.status, 1, reused.stdout + reused.stderr);
  assert.match(reused.stdout, /executor must differ from reviewer/);
  assert.match(reused.stdout, NOT_CLOSURE_READY_LINE);
  assert.match(reused.stdout, /closure-ready/, "the former loose regex demonstrates the false-green channel");
  assert.doesNotMatch(reused.stdout, CLOSURE_READY_LINE, "the exact successful line must not match the negated status");
});

test("copied negative controls reject duplicate active versions and new legacy Plans", (t) => {
  const target = copyFixture(t);
  for (const version of [1, 2]) put(target, `docs/requirements/topic/v00${version}.md`, `---\nstatus: active\nversion: ${version}\ncreated: 2026-12-09\n---\n# Requirement ${version}\n`);
  put(target, "docs/requirements/README.md", "# Requirements Index\n## Active Versions\n| Topic | Active requirement |\n| --- | --- |\n| `topic` | [v001](topic/v001.md) |\n");
  assert.equal(run(target, ["tools/requirement-status.mjs", "--check"]).status, 1);
  put(target, "docs/requirements/topic/v002.md", "---\nstatus: draft\nversion: 2\ncreated: 2026-12-09\n---\n# Draft\n");
  put(target, "docs/plans/2026-12-09-0100-legacy-plan.md", "---\nstatus: draft\nmission: standalone\nwork-item: local:legacy\nverify: [test]\n---\n# Legacy\n## Phase 1 — Work\n- [ ] Add: result\n## Phase 2 — Proof\n- [ ] Proof: test\n");
  const legacy = run(target, ["tools/plan-status.mjs", "--check", "docs/plans/2026-12-09-0100-legacy-plan.md"]);
  assert.equal(legacy.status, 1);
  assert.match(legacy.stdout + legacy.stderr, /missing exact requirement|forbidden legacy field/);
});
