import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  readIndex, validateLifecycleTransition, validatePlanBinding, validateRepository, validateRequirements,
} from "../template/tools/requirement-status.mjs";

const sourceRoot = fileURLToPath(new URL("../", import.meta.url));
const review = "#review-run-fixture-1-aabbccdd";
const audit = "#audit-run-fixture-1-aabbccdd";
const requirementPath = "docs/requirements/topic/v001.md";
const planPath = "docs/plans/2026-12-09-0100-fixture-plan.md";
const requirement = ({ status = "active", version = 1, supersedes, successor, body = "Confirmed scope" } = {}) => `---\nstatus: ${status}\nversion: ${version}\ncreated: 2026-12-09${supersedes ? `\nsupersedes: ${supersedes}` : ""}${successor ? `\nsuperseded-by: ${successor}` : ""}\n---\n\n# Requirement\n\n${body}\n`;
const index = (target = "topic/v001.md") => `# Requirements Index\n\n## Active Versions\n\n| Topic | Active requirement |\n| --- | --- |\n| \`topic\` | [${target.match(/v\d{3}/)?.[0] || "v001"}](${target}) |\n`;
function plan({ status = "active", bound = requirementPath, complete = false, reconciliation = "" } = {}) {
  return `---\nstatus: ${status}\nrequirement: ${bound}\nverify: [test]\n---\n# Fixture\n## Phase 1 — Result\n- [${complete ? "x" : " "}] Add: behavior\n## Phase 2 — Proof\n- [${complete ? "x" : " "}] Proof: tests\n${reconciliation}## Draft Review Record\n- dispatch review ${review} to ses_review\n- 2026-12-09：iteration 1，共识 pass ${review}\n## Execution\n- Executor: ses_execute\n## Verification\n${complete ? "- pass test run exit=0\n" : ""}## Closure\n${complete ? `- dispatch audit ${audit} to ses_audit\n- accepted ${audit}: independent acceptance\n` : ""}`;
}
function put(root, path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}
function fixture(t) {
  mkdirSync(join(sourceRoot, "_tmp", "requirement-status"), { recursive: true });
  const root = mkdtempSync(join(sourceRoot, "_tmp", "requirement-status", "case-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  put(root, requirementPath, requirement());
  put(root, "docs/requirements/README.md", index());
  return root;
}
function supersede(root) {
  put(root, requirementPath, requirement({ status: "superseded", successor: "docs/requirements/topic/v002.md" }));
  put(root, "docs/requirements/topic/v002.md", requirement({ version: 2, supersedes: requirementPath }));
  put(root, "docs/requirements/README.md", index("topic/v002.md").replace("[v001]", "[v002]"));
}

test("active index, current draft, in-flight plan and bootstrap binding pass", (t) => {
  const root = fixture(t);
  put(root, planPath, plan({ status: "draft" }));
  assert.deepEqual(validateRepository(root).errors, []);
  assert.deepEqual(validatePlanBinding(join(root, planPath), root).errors, []);
  const bootstrap = join(sourceRoot, "docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md");
  assert.deepEqual(validatePlanBinding(bootstrap, sourceRoot).errors, []);
  assert.deepEqual(validateRequirements(sourceRoot).errors, []);
});

test("draft rejects missing, dangling, directory and alias bindings", (t) => {
  for (const [name, bound] of [
    ["missing", undefined], ["dangling", "docs/requirements/topic/v999.md"],
    ["directory", "docs/requirements/topic"], ["alias", "docs/requirements/topic/current.md"],
    ["outside", "docs/requirements/topic/v001.md/../v001.md"],
  ]) {
    const root = fixture(t);
    const content = plan({ status: "draft", bound });
    put(root, planPath, bound === undefined ? content.replace(`requirement: ${requirementPath}\n`, "") : content);
    assert.ok(validatePlanBinding(join(root, planPath), root).errors.length, name);
  }
});

test("draft rejects non-active and non-current requirement baselines", (t) => {
  for (const status of ["draft", "superseded", "cancelled"]) {
    const root = fixture(t);
    put(root, requirementPath, requirement({ status, ...(status === "superseded" ? { successor: "docs/requirements/topic/v002.md" } : {}) }));
    if (status === "superseded") put(root, "docs/requirements/topic/v002.md", requirement({ version: 2, supersedes: requirementPath }));
    put(root, planPath, plan({ status: "draft" }));
    assert.ok(validatePlanBinding(join(root, planPath), root).errors.length, status);
  }
  const root = fixture(t);
  put(root, "docs/requirements/topic/v002.md", requirement({ version: 2 }));
  put(root, "docs/requirements/README.md", index("topic/v002.md").replace("[v001]", "[v002]"));
  put(root, planPath, plan({ status: "draft" }));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /current indexed/);
});

test("requirement structure rejects duplicate active, missing versions and invalid index states", (t) => {
  const root = fixture(t);
  put(root, "docs/requirements/topic/v002.md", requirement({ version: 2 }));
  assert.match(validateRequirements(root).errors.join("\n"), /duplicate active versions/);
  put(root, "docs/requirements/topic/v002.md", requirement({ version: 2, status: "cancelled" }));
  put(root, "docs/requirements/README.md", `${index()}\| \`topic\` | [v001](topic/v001.md) |\n`);
  assert.match(validateRequirements(root).errors.join("\n"), /duplicate active-index topic/);
  put(root, "docs/requirements/README.md", index("topic/v999.md"));
  assert.match(validateRequirements(root).errors.join("\n"), /target missing|active version missing/);
  put(root, "docs/requirements/README.md", index("topic/./v001.md"));
  assert.ok(readIndex(root).errors.some((error) => /alias|mismatched/.test(error)));
  put(root, "docs/requirements/README.md", "# Requirements\n");
  assert.match(validateRequirements(root).errors.join("\n"), /Active Versions/);
});

test("completed history retains a superseded binding without reconciliation", (t) => {
  const root = fixture(t);
  put(root, planPath, plan({ complete: true }));
  supersede(root);
  const result = validatePlanBinding(join(root, planPath), root);
  assert.equal(result.category, "completed");
  assert.deepEqual(result.errors, []);
  assert.equal(result.ledger.deliveryReady, true);
  assert.deepEqual(validateRepository(root).errors, []);
});

test("in-flight superseded binding requires one authoritative reconciliation", (t) => {
  const root = fixture(t);
  supersede(root);
  put(root, planPath, plan());
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /Decision|Authority/);
  const continueEntry = `## Requirement Reconciliation\n- Decision: continue-original\n- Authority: human-approved scope record\n`;
  put(root, planPath, plan({ reconciliation: continueEntry }));
  assert.deepEqual(validatePlanBinding(join(root, planPath), root).errors, []);
  const reviseEntry = `## Requirement Reconciliation\n- Decision: revise-and-re-review\n- Authority: human-approved scope record\n- Review: ${review}\n`;
  put(root, planPath, plan({ reconciliation: reviseEntry }));
  assert.deepEqual(validatePlanBinding(join(root, planPath), root).errors, []);
  put(root, planPath, plan({ reconciliation: reviseEntry.replace(review, "#review-run-fixture-2-bbccddee") }));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /latest accepted/);
  const successorEntry = `## Requirement Reconciliation\n- Decision: supersede-with-successor\n- Authority: human-approved scope record\n- Successor: docs/plans/2026-12-09-0200-successor-plan.md\n`;
  put(root, planPath, plan({ reconciliation: successorEntry }));
  assert.deepEqual(validatePlanBinding(join(root, planPath), root).errors, []);
  put(root, planPath, plan({ reconciliation: continueEntry.replace("- Authority", "- Decision: continue-original\n- Authority") }));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /exactly one/);
});

test("terminal plans stay readable but are never closure-ready", (t) => {
  for (const status of ["cancelled", "superseded", "deferred"]) {
    const root = fixture(t);
    put(root, planPath, plan({ status, complete: true, bound: "docs/requirements/topic/v999.md" }));
    const result = validatePlanBinding(join(root, planPath), root);
    assert.equal(result.category, "terminal");
    assert.deepEqual(result.errors, []);
    assert.equal(result.ledger.deliveryReady, false);
  }
});

test("lifecycle transition allows metadata-only supersession and cancellation", () => {
  const active = requirement();
  const superseded = requirement({ status: "superseded", successor: "docs/requirements/topic/v002.md" });
  assert.deepEqual(validateLifecycleTransition(active, superseded), []);
  assert.deepEqual(validateLifecycleTransition(active, requirement({ status: "cancelled" })), []);
  assert.deepEqual(validateLifecycleTransition(requirement({ status: "draft" }), active), []);
  assert.deepEqual(validateLifecycleTransition(active, active), []);
});

test("lifecycle transition rejects body and immutable-field mutation", () => {
  const active = requirement();
  for (const changed of [
    requirement({ body: "Silent scope change" }),
    requirement({ version: 2 }),
    active.replace("created: 2026-12-09", "created: 2026-12-10"),
    active.replace("status: active", "status: superseded"),
    requirement({ status: "superseded", successor: "docs/requirements/topic/v002.md" }).replace("Confirmed scope", "Changed"),
  ]) assert.ok(validateLifecycleTransition(active, changed).length);
  const cancelled = requirement({ status: "cancelled" });
  assert.ok(validateLifecycleTransition(cancelled, active).length);
  const badCancellation = cancelled.replace("# Requirement", "# Changed");
  assert.ok(validateLifecycleTransition(active, badCancellation).length);
});

test("new legacy schema is rejected in consumer and source checkouts without corpus exemptions", (t) => {
  const root = fixture(t);
  put(root, planPath, plan().replace(`requirement: ${requirementPath}`, "mission: standalone\nwork-item: local:fixture"));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /missing exact requirement/);
  const historicalPath = "docs/plans/legacy/2026-12-09-0100-legacy-plan.md";
  put(root, historicalPath, plan().replace(`requirement: ${requirementPath}\n`, ""));
  assert.ok(validatePlanBinding(join(root, historicalPath), root).errors.length);
  put(root, "template/AGENTS.md", "# source layout must not enable exemptions\n");
  const historical = validatePlanBinding(join(root, historicalPath), root);
  assert.equal(historical.category, "invalid");
  assert.match(historical.errors.join("\n"), /missing exact requirement/);
});

test("flat layout and legacy fields are mandatory for every new schema state", (t) => {
  const root = fixture(t);
  put(root, "docs/plans/nested/2026-12-09-0100-fixture-plan.md", plan());
  assert.match(validatePlanBinding(join(root, "docs/plans/nested/2026-12-09-0100-fixture-plan.md"), root).errors.join("\n"), /flat dated/);
  put(root, planPath, plan().replace("verify: [test]", "mission: old\nwork-item: M1-WI1\nverify: [test]"));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /forbid mission\/work-item/);
  put(root, planPath, plan({ status: "completed", complete: true }));
  assert.match(validatePlanBinding(join(root, planPath), root).errors.join("\n"), /new-schema status/);
});
