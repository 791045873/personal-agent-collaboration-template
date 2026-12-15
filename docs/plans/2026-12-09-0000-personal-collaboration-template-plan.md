---
status: active
requirement: docs/requirements/personal-collaboration-template/v001.md
verify: [installer, shell, workflow, consumer, docs]
---

# Personal Collaboration Template With Versioned Requirements

> Source: `docs/requirements/personal-collaboration-template/v001.md`

## Current Baseline

The repository distributes an AGE/roadmap-led template while the human-approved direction is a personal-project collaboration template. Current plans use roadmap `mission`/`work-item` bindings, current requirements have no explicit version lifecycle, and consumer CI mixes engine regression with template validation. Existing standalone plan parsing, independent review/execution/audit receipts, installer tests, document guards, and daily logs are reusable. Historical records and the optional mission-driver engine must remain untouched in behavior and content. WI5 explicitly absorbs the pending WI4 autonomy-fallback reconciliation, so no second work item or plan owns that repair.

## Goals

- Deliver one coherent source-and-installed contract for small personal full-stack projects: versioned active requirements → exact-version-bound plan → independent draft review → independent execution and verification → distinct closure audit → daily log.
- Remove attractor, roadmap worklist, host-goal, parallel-worktree, and heavy accepted-plan payload instructions from current source/consumer guidance and distribution.
- Add mechanical requirement-version and plan-binding validation with negative controls while preserving legitimate historical plans.
- Align root/template documentation, installer, hooks, helpers, CI, and tests; run the real consumer gates.

## Non-Goals

- No mission-driver engine, monitor, plugin, mission runtime, or historical-record migration/deletion.
- No automatic upgrade of existing installations and no new autonomous runtime.
- No compatibility rename of `install-age` or `AGE_*` identifiers merely for terminology cleanup.
- No mass cleanup of historical references or old plan schemas.
- No Git commit, payload, worktree, or delivery claim: the supplied workspace is not a Git repository. The old source WI5 checkbox is only bootstrap bookkeeping and may be ticked after independent closure; the new consumer contract has no roadmap tick or Git-delivery closure dependency.

## Task Route

- Type: requirement synthesis + architecture/workflow contract change + implementation and verification.
- Owner Docs: `docs/requirements/personal-collaboration-template/v001.md`, `docs/guides/doc-organization.md`, `docs/guides/requirements-synthesis.md`, `docs/guides/plan-authoring-and-execution.md`, `docs/guides/audit-execution.md`, `docs/guides/log-writing.md`, `docs/guides/roadmap-goal-execution.md`, root/template `docs/context/{project-context,codebase-map,ai-autonomy-policy}.md`, `docs/architecture/template-vs-realproject-boundary.md`.
- Skill Selection Basis: use `docs/skills/common/plan-audit-prompt.md` for independent draft review and `docs/skills/common/closure-audit-prompt.md` for closure; update both to the exact-requirement contract. No engine skill is needed.

## Infrastructure And Config Prereqs

No external services, credentials, package installation, database, Git repository, or deployment is required. Node.js and Bash are required. Verification keys bind these exact root commands:

- `installer`: `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`
- `shell`: `bash tools/check-install-age.sh`
- `workflow`: `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`
- `consumer`: `node tools/verify-consumer.mjs`
- `docs`: `node tools/check-doc-timeliness.mjs`

Phase 1 explicitly creates `tools/requirement-status.mjs` and `tools/requirement-status.test.mjs`. Phase 3 must add the implementation to required tools and the test to the aggregate's fixed suite identity, aggregate self-tests, CI trigger paths, and project-context commands. Missing files, omitted requirement tests, failed children, and zero discovered tests must fail. Git-only checks are unavailable and are not success claims.

## Plan Lifecycle And Compatibility Matrix

This executing plan is the bootstrap plan, not a historical exemption. At draft acceptance it carries both the old roadmap fields and the exact `requirement` field. As Phase 1's first implementation edit, the executor moves it unchanged except for schema migration to `docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md`, removes `mission`/`work-item`, preserves all review/execution/verification/closure records, and continues under the new parser. The old path is not reused for another plan. No blanket exemption for new legacy-schema plans is allowed.

| Plan category | Requirement state | Required behavior |
| --- | --- | --- |
| New `draft` | Exact file is active and indexed as current | Accept binding |
| New `draft` | Missing, non-active, non-current, cancelled, directory, or alias target | Reject |
| `active` / `held` in-flight | Original version later superseded | Require a durable `## Requirement Reconciliation` entry naming the decision and authority before continued delivery |
| Completed requirement-bound historical plan | Original version later superseded | Preserve binding; current-version changes do not invalidate history |
| `cancelled` / `superseded` / `deferred` plan | Any | Readable history, never delivery-ready |
| Legacy source plan without new schema | Any | Preserve without migration; do not include it in the fresh-consumer schema gate |

For an in-flight plan, reconciliation must choose exactly one: continue the original pinned scope with human approval; revise the plan and obtain a new independent draft review; or mark it superseded and link a successor plan. A completed plan derives completion from its phases, verification, executor, and independent closure rather than a written `completed` status.

Requirement `body` means all Markdown after the frontmatter. After confirmation, only `status` and `superseded-by` frontmatter fields may change during a normal supersession; `version`, `created`, `supersedes`, and the body are immutable. Cancellation changes only `status`. A single-snapshot validator checks current structure, not past immutability; lifecycle transition tests must compare before/after fixtures and reject body or immutable-field changes while allowing the metadata-only transition.

## Phase 1 — Requirement And Plan Contracts

Targets: `docs/requirements/`, `docs/guides/{requirements-synthesis,doc-organization,plan-authoring-and-execution,audit-execution}.md`, `docs/plans/README.md`, `tools/{requirement-status,consumer-ledger,plan-status}.mjs`, `tools/{requirement-status.test,plan-status.test}.mjs`, this plan's migration.
Skill: common/plan-audit-prompt.md

- [x] Add: define self-contained `docs/requirements/<topic>/vNNN.md` files with `draft|active|superseded|cancelled`, a non-duplicating active index, immutable confirmed bodies, lifecycle pointers, and same-day log records for version transitions. Keep design/architecture/context as current in-place baselines.
- [x] Add: replace new-plan `mission`/`work-item` bindings with required exact `requirement` version paths and flat dated plan files; bind draft creation to the current active version. Preserve 2–6 phases, one result surface, explicit proof, real verification, and no-plan boundaries.
- [x] Fix: migrate this bootstrap plan to the flat new schema first, preserving its identity and receipts; implement the full draft/in-flight/completed/terminal/legacy matrix above without a broad legacy bypass.
- [x] Add: create `tools/requirement-status.mjs` and its test file; validate index/version structure and before/after lifecycle transitions, including the metadata/body boundary.
- [x] Proof: test missing/dangling/directory/alias bindings, non-active new-plan bindings, duplicate active versions, missing versions, invalid index targets/statuses, cancelled topics, valid historical superseded bindings, in-flight reconciliation choices, terminal plans, body mutation rejection, and metadata-only supersession. Ensure zero selected tests is a failure.

Exit Criteria:

- [x] Requirement lifecycle, exact plan binding, and in-flight reconciliation are normatively specified and mechanically checked with positive and negative controls.
- [x] This bootstrap plan passes the new checker at its flat path with an exact requirement field and no roadmap fields; new legacy-schema plans are rejected.
- [x] Independent roles and verification requirements remain intact; no self-acceptance fallback is introduced.

## Phase 2 — Current Documentation And Template Rewrite

Targets: root/template `README*`, `AGENTS.md`, `docs/index.md`, `START-HERE-after-copy.md`, current context/autonomy/architecture/design guides, retained common skills, requirement/plan/log templates.
Skill: common/plan-audit-prompt.md

- [x] Fix: rewrite current source and consumer-facing entrypoints for personal small full-stack projects; remove attractor concepts and roadmap/goal/parallel/worktree/payload rules rather than merely relabeling them.
- [x] Fix: retain Input → clarified versioned requirement → design/architecture → plan when triggered → independent review/execution/audit → daily log. Keep daily logs at `docs/logs/{year}/{month}-{day}.md`, append-only, for active development days without duplicating plan detail.
- [x] Fix: simplify consumer onboarding and current context/codebase-map/template-boundary facts to the new repository identity and actual commands. Reconcile root/template autonomy policies with mandatory independent acceptance; WI4 has no separate remaining carrier.
- [x] Fix: update retained plan/closure prompts and requirement/design/architecture skeletons to read the exact bound requirement version and current active index. Remove AGE-gap and roadmap-specific prompts from the current consumer registry/distribution.
- [x] Proof: compare root and installed-template routers/rules for contradictions; scan current managed consumer docs for retired terminology and stale roadmap/plan paths. Historical records and explicitly legacy source-only files are excluded by named scope, not global ignore.

Exit Criteria:

- [x] A cold Agent can start from current root/template docs and follow one coherent versioned-requirement independent-plan workflow without encountering retired instructions.
- [x] Daily logging, real verification, human scope authority, and document/code synchronization remain explicit.
- [x] No owner-doc update is omitted silently; historical files remain untouched.

## Phase 3 — Installer, Hooks, CI, And Aggregate

Targets: `install-age.manifest`, `tools/install-age.mjs`, `template/install/`, consumer helpers/tests, `.github/workflows/consumer-contract.yml`, `tools/{verify-consumer.mjs,verify-consumer.test.mjs,package.json,README.md}`, `docs/context/project-context.md`, shell/integration fixtures.
Skill: common/closure-audit-prompt.md

- [x] Fix: stop installing roadmap guides/worklists, AGE-specific audit material, and heavy accepted-plan payload helpers; install the versioned requirement index/templates and lightweight independent-plan tools, including `requirement-status.mjs`. Keep compatibility filenames where behavior is unaffected.
- [x] Fix: replace installer-created onboarding/standalone plan directories with the flat plan layout; update pre-commit to validate changed requirement versions and exact-bound plans without a roadmap branch.
- [x] Fix: remove mandatory engine regression from consumer CI/aggregate while retaining actual template installer, workflow, guard, hook, installed-scaffold, negative-control, and CI-wiring checks. Add `requirement-status.test.mjs` to fixed suite identity, required-tool checks, aggregate self-tests, CI paths, and project-context; prove omission fails.
- [x] Add: fresh-install assertions for active requirement index, flat plans, retained independent workflow/logging, and absence of roadmap/engine/heavy payload distribution; add failure fixtures for stale registry/manifest/hook/CI drift.
- [x] Add: an installed-scaffold end-to-end test that does not run `git init`: create an active requirement/index and exact-bound plan, run requirement and plan validation, and prove closure checks need no Git repository, commit, payload, worktree, or hook. Keep Git-hook integration as a separate additional branch.
- [x] Proof: run the `installer`, `shell`, and `workflow` commands, then `consumer` after the aggregate has been updated. Record suite/test counts and platform scope; no cached or zero-test result counts as success.

Exit Criteria:

- [x] Fresh installations contain exactly the revised managed template and required validation helpers with no retired workflow instructions.
- [x] Consumer aggregate and CI cover every managed packaging/workflow surface, including requirement tests, and fail visibly on omissions or negative controls.
- [x] All listed installer/workflow/consumer commands exit 0 with real discovered tests; the no-Git path passes.

## Phase 4 — Full Verification And Closure Preparation

Targets: this plan at its flat path, `docs/context/project-context.md`, `docs/logs/{year}/{month}-{day}.md` for every actual development day, legacy roadmap WI5, any warranted bug/lesson notes.
Skill: common/closure-audit-prompt.md

- [x] Proof: run all frontmatter verification keys from a clean final workspace, including `docs`; confirm nonzero test discovery and record exact results in Verification. Run additional focused checks only as supplements, never as replacements for the module/aggregate gates.
- [x] Proof: inspect the actual source and fresh-installed trees for scope, current/historical separation, broken references, accidental engine/history edits, and requirement/plan/role consistency. The executor records identity and does not self-accept.
- [x] Fix: resolve every in-scope failure before closure or hold the plan; a negative fixture's expected red is not an unexpected suite failure. Record any residual limitation honestly.
- [x] Add: write each actual development day's append-only log with human-directed decisions, material implementation decisions, verification summary, and explicit bug-note/lesson assessment; do not duplicate plan progress. No Git delivery is claimed.

Exit Criteria:

- [x] All Phase items and required verification are complete, actual actors are recorded, and the plan is ready for a closure auditor distinct from both draft reviewer and executor.
- [x] Current source/consumer docs and tests agree with `docs/requirements/personal-collaboration-template/v001.md`.
- [x] Actual daily logs and owning context docs are updated; bug/lesson needs are explicitly assessed.
- [x] Final consumer closure requires only completed counting domains, passing verification, recorded executor, and distinct independent closure acceptance. After acceptance the coordinator may tick legacy WI5 without any Git action; until then WI5 remains unchecked.

## Execution

- Executor: agent-01a2592f-7f25-7eef-9d2f-5243dc437b1d
- The independent executor completed implementation and verification without adding closure acceptance. The coordinator recorded the actual dispatched agent id after execution.

## Draft Review Record

- dispatch review #review-20261209-2026-12-09-0000-personal-collaboration-template-plan-1-9e31e704 to agent-01a25926-9e31-7040-ac80-32c8bf307d90
- Iteration 1 outcome: changes-required. The independent reviewer identified bootstrap schema closure, draft/in-flight/history classification, non-Git closure, WI4 ownership overlap, and conditional test-file binding as blockers. The coordinator absorbed WI4 into WI5, added the exact active index pointer, selected an explicit bootstrap migration and requirement test module, defined the compatibility matrix and no-Git closure, and left requirement v001's confirmed body unchanged.
- dispatch review #review-20261209-2026-12-09-0000-personal-collaboration-template-plan-2-9e31e705 to agent-01a25926-9e31-7040-ac80-32c8bf307d90
- 2026-12-09：iteration 2，共识 pass #review-20261209-2026-12-09-0000-personal-collaboration-template-plan-2-9e31e705
- Reviewer: agent-01a25926-9e31-7040-ac80-32c8bf307d90, independent draft reviewer only. Iteration 2 confirmed all prior blockers resolved; two P2 wording residuals were corrected without expanding scope. No execution or closure approval is implied.

## Closure Findings

- [x] Fix: reject reviewer=executor in the consumer independence contract and add direct plus installed-scaffold negative controls; retain distinct auditor checks.
- [x] Fix: make the no-Git closure test match the exact successful line and explicitly reject `not closure-ready` false greens.
- [x] Fix: remove the unregistered current-normative AGE practice-gap skill and prove retired current-skill content cannot silently remain outside the fresh-install scan.
- [x] Fix: align the new independence bug note with the bug-writing guide by adding test levels and line-number artifact references, and use the dated-time filename consistently in the note and inbound references.
- [x] Fix: separate the consumer bug-index skeleton from the source-project bug index and add installed-reference negative controls so source-only bug links cannot dangle in fresh installations.
- [x] Fix: append a Verification correction that supersedes the stale three-finding count without rewriting the append-only evidence history.

## Verification

- pass installer 2026-12-09-final-installer exit=0
- Evidence: exact command `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`; 54 tests, 54 passed, 0 failed.
- pass shell 2026-12-09-final-shell exit=0
- Evidence: exact command `bash tools/check-install-age.sh`; 28 assertions passed.
- pass workflow 2026-12-09-final-workflow exit=0
- Evidence: exact command `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`; 43 tests, 43 passed, 0 failed. Includes nonzero requirement tests and the no-Git installed-scaffold path.
- pass consumer 2026-12-09-final-consumer exit=0
- Evidence: exact command `node tools/verify-consumer.mjs`; installer 54/54, shell 28/28 assertions, workflow 43/43, guards 5/5, consumer 3/3, aggregate self-tests 3/3, every fixed suite PASS with nonzero discovery.
- pass docs 2026-12-09-final-docs exit=0
- Evidence: exact command `node tools/check-doc-timeliness.mjs`; 84 docs scanned, no configured syntax findings. This is a syntax guard, not semantic freshness proof.
- Platform scope: Windows 10.0.26300 host, Node.js v24.16.0, WSL GNU Bash 5.1.16 with Windows Node interop. No engine regression command was run or claimed as a consumer gate.
- Additional checks: `node tools/requirement-status.mjs --check` exit 0; migrated Plan `node tools/plan-status.mjs --check docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` exit 0 with receipt/requirement integrity PASS and not closure-ready before coordinator identity and independent closure.
- Failure history retained: the first shell attempt exited 1 because WSL lacked `node`; WSL `node.exe` fallback was added and the full command then passed. Workflow iterations exited 1 at 37/43, 39/43, and 42/43 before the final 43/43. Concurrent installer/aggregate attempts encountered test-fixture cleanup EPERM; installer was 52/54 and aggregate installer child 53/54 in those attempts. Cleanup was hardened and serial final runs passed 54/54 and the full aggregate. No red result is presented as a pass.
- Residual limitation: optional source-wide `node tools/check-doc-references.mjs` exited 1 on the pre-existing engine/reference corpus. Newly touched consumer references and all fresh-installed reference gates pass; no source-wide clean-reference claim is made. Historical engine/reference cleanup is outside this Plan.
- Closure Finding repair history: round 1 rejected the Plan for reviewer=executor independence bypass, the no-Git substring false-green channel, and current-skill AGE residue. Focused repair proof `node --test --test-reporter=tap tools/plan-status.test.mjs tools/workflow-contract.test.mjs` exited 0 with 28/28 tests. The installed reviewer=executor fixture exits 1 as required; its output contains `not closure-ready`, matches the former loose `/closure-ready/` expression, and does not match the new exact `^closure-ready$` line. `python tools/check-lessons-and-bugs.py` exited 0 with zero findings after recording `docs/bugs/2026-12-09-0000-reviewer-executor-independence-bypass.md`.
- pass installer 2026-12-09-closure-fix-installer exit=0
- Evidence: final serial rerun of `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`; 54 tests, 54 passed, 0 failed.
- pass shell 2026-12-09-closure-fix-shell exit=0
- Evidence: final serial rerun of `bash tools/check-install-age.sh`; 28 assertions passed.
- pass workflow 2026-12-09-closure-fix-workflow exit=0
- Evidence: final serial rerun of `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`; 45 tests, 45 passed, 0 failed. The two added tests cover reviewer/executor independence and complete current-source skills scanning.
- pass consumer 2026-12-09-closure-fix-consumer exit=0
- Evidence: final serial rerun of `node tools/verify-consumer.mjs`; installer 54/54, shell 28/28 assertions, workflow 45/45, guards 5/5, consumer 3/3, aggregate self-tests 3/3, all fixed suites PASS.
- pass docs 2026-12-09-closure-fix-docs exit=0
- Evidence: final serial `node tools/check-doc-timeliness.mjs`; 83 docs scanned after deleting the exact retired prompt, no configured syntax findings. `node tools/requirement-status.mjs --check` also exited 0 with `requirement-status: PASS`.
- Final Plan check: `node tools/plan-status.mjs --check docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` exited 1 with `not closure-ready`. All three Closure Findings are checked and every verification key passes; the only remaining receipt blocker is `latest audit dispatch is pending or rejected`, so independent closure acceptance is still required. No new Closure accepted line was added by the executor.
- Round 2 bug-note finding repair: renamed only the new note to `docs/bugs/2026-12-09-0000-reviewer-executor-independence-bypass.md`, registered it in `docs/bugs/README.md`, updated every inbound reference, added unit/unit-contract/integration/end-to-end test levels, and pinned Affected Artifacts to actual path:line ranges. No guide, guard, or older bug note was changed. `python tools/check-lessons-and-bugs.py` exited 0 with `findings: 0`; `node tools/check-doc-timeliness.mjs` exited 0 with 83 docs and no configured findings; `node tools/verify-consumer.mjs` exited 0 with installer 54/54, shell 28/28 assertions, workflow 45/45, guards 5/5, consumer 3/3, and aggregate self-tests 3/3.

- Count correction: 先前 three Closure Findings 计数已被后续四项及本轮两项取代。此处仅追加更正，先前 Verification 证据和计数均保持原样，不改写 append-only 历史。
- Round 3 repair evidence: added `template/docs/bugs/README.md` as the generic consumer skeleton while preserving the source index, mapped it explicitly in `install-age.manifest`, and added only `docs/bugs/README.md` to `DOC_FILES`. Focused `node --test --test-reporter=tap tools/install-age.test.mjs tools/install-age.integration.test.mjs tools/doc-guards.test.mjs` exited 0 with 60/60 tests. The new integration case proves the fresh index has no source-only note, its initial reference gate exits 0, and adding the source-only note link makes the installed reference gate exit 1 with the README path and missing note in diagnostics.
- pass installer 2026-12-09-round3-installer exit=0
- Evidence: serial `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`; 55 tests, 55 passed, 0 failed.
- pass shell 2026-12-09-round3-shell exit=0
- Evidence: serial `bash tools/check-install-age.sh`; 28 assertions passed.
- pass workflow 2026-12-09-round3-workflow exit=0
- Evidence: serial `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`; 45 tests, 45 passed, 0 failed.
- pass consumer 2026-12-09-round3-consumer exit=0
- Evidence: serial `node tools/verify-consumer.mjs`; installer 55/55, shell 28/28 assertions, workflow 45/45, guards 5/5, consumer 3/3, aggregate self-tests 3/3, all fixed suites PASS. This aggregate reruns the actual fresh-installed reference positive and negative controls.
- pass docs 2026-12-09-round3-docs exit=0
- Evidence: serial `node tools/check-doc-timeliness.mjs`; 84 docs scanned, no configured syntax findings. `node tools/requirement-status.mjs --check` exited 0 with `requirement-status: PASS`; `python tools/check-lessons-and-bugs.py` exited 0 with `findings: 0`.
- Round 3 Plan check: `node tools/plan-status.mjs --check docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` exited 1 with `not closure-ready`, as expected while audit round 3 is pending. Both new Closure Findings are checked and every verification key passes; the remaining receipt blocker is independent closure acceptance. No Closure accepted line was added by the executor.

## Closure

- dispatch audit #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-1-754e729b to agent-01a2594e-754e-729b-8c5a-9dccaa8136d9
- rejected #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-1-754e729b: P1 reviewer=executor independence bypass and P2 no-Git assertion false-green channel plus current-skill AGE residue; carriers are the three unchecked Closure Findings above.
- dispatch audit #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-2-754e729c to agent-01a2594e-754e-729b-8c5a-9dccaa8136d9
- rejected #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-2-754e729c: final format review exposed a P1 source-only bug-index link installed without its target and a P2 stale finding count; new Closure Findings carry both fixes.
- dispatch audit #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-3-754e729d to agent-01a2594e-754e-729b-8c5a-9dccaa8136d9
- accepted #audit-20261209-2026-12-09-0000-personal-collaboration-template-plan-3-754e729d: independent auditor agent-01a2594e-754e-729b-8c5a-9dccaa8136d9 found no P0/P1/P2 findings; all six Closure Findings are complete, source/consumer bug-index boundaries and dangling-link controls pass, and rerun gates are installer 55/55, shell 28/28, workflow 45/45, consumer aggregate all suites green, docs 84 scanned, requirement-status PASS, bug/lesson guard zero findings.

## Deferred But Adjudicated

### Historical Source And Optional Engine

- Classification: out-of-scope improvement.
- Why Not Blocking Closure: the accepted result is the current source/consumer template contract; historical records and optional engine behavior are explicitly preserved and are not distributed as the new consumer workflow.
- Successor Required: no.

### Git Delivery In The Supplied Workspace

- Classification: out-of-scope improvement.
- Why Not Blocking Closure: the workspace has no Git metadata and the human-approved new consumer contract removes payload/commit closure. Independent acceptance and real tests remain mandatory; no commit or diff-check success is claimed.
- Successor Required: no.
