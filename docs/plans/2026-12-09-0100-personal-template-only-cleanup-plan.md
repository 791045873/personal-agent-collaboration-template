---
status: active
requirement: docs/requirements/personal-collaboration-template/v002.md
verify: [installer, shell, workflow, consumer, docs, refs, requirements]
---

# Personal Template Only Cleanup

> Source: `docs/requirements/personal-collaboration-template/v002.md`

## Current Baseline

The consumer template already works independently, but the source checkout still contains the optional mission-driver engine, AGE/plugin/mission runtime, old CI and tooling, historical execution corpus, and owner docs describing that retired scope. The human has now explicitly superseded the earlier preservation decision. Requirement v001 is superseded with its body unchanged; v002 is the only active indexed requirement. The completed personal-collaboration plan, this cleanup plan, the current daily log, and consumer regression records are preserved.

## Goals

- Reduce the checkout to the personal collaboration template and the assets required to install, validate, test, document, and release it.
- Delete mission-driver, AGE-only runtime/tooling/CI, obsolete source owner docs, and historical AGE/engine execution corpus.
- Remove code/test/documentation dependencies on deleted files while preserving useful consumer regression controls and current requirement history.
- Prove source and fresh-installed operation without engine, pnpm, Git metadata, or deleted corpus; close through independent audit.

## Non-Goals

- No new application, autonomous runner, installer rename, compatibility alias, or consumer migration mechanism.
- No deletion of requirement v001/v002, `docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md`, this cleanup plan, `docs/logs/2026/12-09.md`, or consumer regression bug notes.
- No rewriting earlier daily-log entries or v001's confirmed body.
- No Git commit, payload, worktree, or delivery claim.

## Task Route

- Type: human-approved repository retirement/deletion + packaging contract + test and owner-doc synchronization.
- Owner Docs: requirement v002, root `AGENTS.md`, `docs/context/`, `docs/architecture/template-vs-realproject-boundary.md`, `docs/architecture/system-baseline.md`, `docs/design/`, `docs/guides/`, `install-age.manifest`, `tools/README.md`.
- Skill Selection Basis: use current plan-audit and closure-audit prompts; use careful explicit-path deletion with preserved-file exclusions and source/install negative controls.

## Infrastructure And Config Prereqs

No engine, package installation, database, external service, Git repository, or deployment is needed. Node.js and Bash are sufficient. Verification keys bind:

- `installer`: `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`
- `shell`: `bash tools/check-install-age.sh`
- `workflow`: `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`
- `consumer`: `node tools/verify-consumer.mjs`
- `docs`: `node tools/check-doc-timeliness.mjs`
- `refs`: `node tools/check-doc-references.mjs`
- `requirements`: `node tools/requirement-status.mjs --check`

Every command must run from the final source tree with nonzero test discovery where applicable. Focused checks are supplements only. If cleanup reveals an additional required consumer command, bind it here before execution rather than reporting an unlisted substitute.

## Deletion And Preservation Boundary

Delete after draft acceptance, using explicit inspected paths and the exclusions below:

- Runtime: `tools/mission-driver/`, `missions/`, `plugin/`, `tools/mission-driver.sh`, `verify-age.sh`, `DEVELOPMENT.md`, source `.githooks/`.
- CI/workspace/tooling: `.github/workflows/{age-ci,web-dist-check}.yml`, `tools/{commit-plan.mjs,commit-plan.test.mjs,audit/,check-duplicates.mjs,jscpd.config.json,check-oversized-code-files.mjs,check-lessons-and-bugs.py,.prettierignore,.prettierrc,package.json,pnpm-workspace.yaml,pnpm-lock.yaml}`.
- Obsolete docs: all of `docs/roadmaps/` and `docs/articles/`; individually inspected AGE/engine/DSH files under `docs/references/`, `docs/examples/`, and `docs/retrospectives/`; old non-versioned requirements; engine/DSH design and architecture files; historical AGE/engine audits/analysis/discussions/testing content except generic retained indexes. Preserve `docs/archive/README.md`, generic indexes/writing guides, and generic references such as `docs/references/playwright-e2e-guide.md`; do not delete these directories wholesale.
- Historical plans and logs except the named current records; engine-only bug notes. Remove generated `_tmp/` only as disposable test output.
- Retired source-code special cases: historical-plan exemption inventory and legacy-source branch, engine-only reference/timeliness exceptions, engine drift scan branch, engine/package CI path references, and tests that read deleted corpus.

Preserve all consumer template/install/validation/test/release assets and generic operational skills. Preserve `docs/plans/README.md`, both named current plans, `docs/logs/index.md`, `docs/logs/2026/12-09.md`, requirement v001/v002 and their index, generic audit/analysis/lesson indexes, and current guides/skills/context/design/architecture after rewriting them to the template-only baseline. Explicitly preserve consumer regression notes `docs/bugs/2026-11-17-0200-consumer-install-safety.md`, `2026-11-17-0210-consumer-plan-delivery.md`, `2026-11-17-0220-consumer-guard-false-greens.md`, and `2026-12-09-0000-reviewer-executor-independence-bypass.md` plus `docs/bugs/README.md`. The deletion operation must explicitly exclude the executing plan; no unguarded `docs/plans/*.md` or repository-root wildcard deletion is permitted.

## Phase 1 — Remove Runtime And Tooling

Targets: runtime/tooling deletion list, `.github/`, `.gitignore`, installer/drift helpers and their direct tests.
Skill: common/plan-audit-prompt.md

- [x] Fix: inspect each target and delete the mission-driver engine, missions, plugin, engine/AGE hooks and CI, AGE-only scripts/tools, engine package/workspace files, and generated temporary output. Do not touch the consumer hook, consumer CI, release workflow, or preserved current records.
- [x] Fix: remove engine/workspace/drift special cases from retained code and configuration; keep functional `install-age`/`age-drift`/`AGE_*` compatibility surfaces only where used.
- [x] Proof: assert deleted runtime/tooling paths are absent and every manifest source exists. Retained executable code, imports/spawns, verification commands, and CI steps must not depend on deleted assets; explicit absence/negative-control path strings and preserved historical evidence are not dependencies.

Exit Criteria:

- [x] The checkout contains no mission-driver runtime or AGE-only executable maintenance surface.
- [x] Installer/drift/consumer code has no deleted-runtime dependency and current preserved files are intact.

## Phase 2 — Remove Obsolete Corpus And Owner Docs

Targets: documentation deletion/preservation list, `tools/requirement-status.mjs`, corpus-dependent tests, current context/design/architecture.
Skill: common/plan-audit-prompt.md

- [x] Fix: delete historical AGE/engine requirements, roadmaps, plans, audits, analyses, discussions, testing records, articles, old logs, and engine-only bugs. Delete only individually inspected AGE/engine/obsolete-schema files under references/examples/retrospectives; preserve generic README/writing guides, `docs/archive/README.md`, and generic testing references while explicitly preserving both current plans and current records.
- [x] Fix: delete engine/DSH design/architecture docs and rewrite retained README/context/design/architecture guides so the only product is the personal collaboration template.
- [x] Fix: remove the historical-plan exemption table/branch and migrate tests that used deleted corpus to self-contained temporary fixtures without weakening positive or negative assertions.
- [x] Proof: before deletion record SHA-256 baselines for v001's Markdown body, the complete previous personal-collaboration Plan, and the existing daily-log prefix. After cleanup prove v001's body is byte-identical, the previous Plan including receipts and binding is byte-identical, and the log starts with the exact original prefix and only appends entries. Verify v001→v002 lifecycle, both current plans, all four named consumer bug notes, and no retained test dependency on deleted corpus.

Exit Criteria:

- [x] Only current personal-collaboration requirements, records, and owner baselines remain in the source documentation tree.
- [x] Requirement/history behavior is tested from fixtures; no broad legacy-schema bypass or self-deletion was introduced.

## Phase 3 — Align Installation, References, CI, And Regression Controls

Targets: manifest/installer tests, workflow/consumer/document guard tests, source README/AGENTS/index/tools docs, `.github/workflows/{consumer-contract,release}.yml`.
Skill: common/closure-audit-prompt.md

- [x] Fix: remove stale active dependencies and instructions from current normative source/installed documentation, executable code, CI path filters/steps, aggregate required tools/suites, release checks, and helper documentation. Keep explicit negative-control literals and historical references inside completed Plans, append-only logs, and consumer bug notes; do not rewrite history to satisfy a text scan.
- [x] Add: source-tree negative controls proving retired runtime/corpus cannot silently remain or return; retain fresh-install no-engine/no-Git checks and requirement/independent-plan controls.
- [x] Proof: run `installer`, `shell`, and `workflow`; then run `consumer`, `docs`, `refs`, and `requirements` after all references are repaired. Record actual counts and any platform limitation honestly.

Exit Criteria:

- [x] Source and fresh installation contain only the curated personal-collaboration workflow and required supporting assets.
- [x] All consumer and current normative/executable source reference checks pass without deleted-corpus inputs or engine-specific exemptions; this is not a claim that preserved historical evidence contains no retired paths.

## Phase 4 — Final Inventory And Independent Closure

Targets: this plan, current daily log, any warranted bug/lesson note, final source/fresh-install inventories.
Skill: common/closure-audit-prompt.md

- [x] Proof: rerun every frontmatter verification key serially from the final tree; inspect explicit preserved/deleted inventories and hash/prefix baselines. Run `node tools/plan-status.mjs --check docs/plans/2026-12-09-0100-personal-template-only-cleanup-plan.md` after every receipt edit and run the same check for the previous personal-collaboration Plan. Before independent acceptance this Plan must have receipt/binding PASS but remain not closure-ready; afterward it must be closure-ready, with both Plans' content and receipts intact.
- [x] Fix: resolve every in-scope broken reference, test dependency, or accidental preserved-file deletion before closure; leave the plan active and report any blocker.
- [x] Add: append the human scope expansion, material deletion decisions, actual verification results, and bug/lesson assessment to the current daily log. Do not rewrite old log entries or add closure acceptance as executor.

Exit Criteria:

- [x] All counting domains and verification keys pass, the executor is recorded, and the final source/install inventories satisfy v002.
- [x] The current daily log and owner docs are synchronized; this plan is ready for a closure auditor distinct from reviewer and executor.

## Execution

- Pre-deletion baselines recorded before any deletion on 2026-12-09. SHA-256 uses raw bytes; requirement body means all Markdown after the closing frontmatter delimiter and its line ending, as defined by the previous Plan.
- v001 Markdown body: `1fd821722d1d9fa7f50ffcbe9f1be3516ec2cc938cb791471265e1f6374cfefb` (6,926 bytes), source `docs/requirements/personal-collaboration-template/v001.md`.
- Complete previous personal-collaboration Plan: `d67a62652884c6d1f970fb186b831be9d36d6fb2f7c2c41900c25b33a762fb67` (27,747 bytes), source `docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md`.
- Original daily-log prefix: `e14a83484678e1d5d12153a31f2e779500e2803b9cfa643907d611ec9593bf02` (5,367 bytes), source `docs/logs/2026/12-09.md`; final proof must show this exact byte sequence remains the prefix and new content is append-only.
- Executor: agent-01a2599a-624b-7a52-a07a-49ce17fb35d4
- The coordinator recorded the actual dispatched independent executor id after implementation; the executor did not add closure acceptance.
- Actual deletion inventory (every target was inspected and named explicitly; no wildcard deletion was used):
  - Runtime/tooling directories: `tools/mission-driver/`, `missions/`, `plugin/`, source `.githooks/`, `tools/audit/`, and disposable `_tmp/` (recreated by tests and removed again after inventory).
  - Runtime/tooling files: `tools/mission-driver.sh`, `verify-age.sh`, `DEVELOPMENT.md`, `.github/workflows/age-ci.yml`, `.github/workflows/web-dist-check.yml`, `tools/commit-plan.mjs`, `tools/commit-plan.test.mjs`, `tools/check-duplicates.mjs`, `tools/jscpd.config.json`, `tools/check-oversized-code-files.mjs`, `tools/check-lessons-and-bugs.py`, `tools/.prettierignore`, `tools/.prettierrc`, `tools/package.json`, `tools/pnpm-workspace.yaml`, and `tools/pnpm-lock.yaml`.
  - Historical directories: `docs/roadmaps/`, `docs/articles/`, `docs/design/age-autonomy/`, all eight retired Plan subdirectories (`age-autonomy`, `dsh-plugin`, `mission-driver-actionable-fixes`, `mission-driver-convergence`, `mission-driver-draft-robustness`, `mission-driver-step-audit`, `multi-plugin-dsh`, `template-consumer`), four retired audit subdirectories, `docs/analysis/dsh-plugins/`, `docs/analysis/dsh-plugin-survey/`, and `docs/testing/2026/`.
  - Obsolete owner/requirement/Plan/bug files: three DSH design docs, `docs/architecture/mission-driver-baseline.md`, `docs/architecture/dsh-plugin-packaging.md`, five old non-versioned requirements, seven old root-level Plans, and the two engine-only bug notes named in the pre-deletion inventory.
  - Historical records: all 18 dated root analysis files inspected before deletion, seven dated discussion files, `docs/testing/known-good-baselines.md`, and 24 old daily logs. Deleted log dates: 07-01, 07-24, 07-27 through 07-30, 08-02, 08-03, 08-23 through 08-28, 08-31, 09-02, 09-05 through 09-08, 11-17, 11-18, 11-28, and 11-30; `docs/logs/2026/12-09.md` was never a deletion target.
  - Individually classified generic-directory files: deleted DSH references `dsh-plugin-development-guide.md`, `dsh-internals-guide.md`, `dsh-extensibility-directions.md`, and engine-generated `context-profile.json`; deleted `complete-small-app-walkthrough.md` plus all five obsolete-schema examples; deleted `docs/retrospectives/template-design-decisions.md` as historical AGE/roadmap/engine content.
- Actual preservation inventory: this cleanup Plan and `docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md`; `docs/plans/README.md`; requirement v001/v002 and `docs/requirements/README.md`; `docs/logs/index.md` and `docs/logs/2026/12-09.md`; all four named consumer bug notes and `docs/bugs/README.md`; generic audit/analysis/lesson/input/discussion indexes; `docs/archive/README.md`; `docs/references/README.md` and `playwright-e2e-guide.md`; `docs/examples/README.md`; `docs/retrospectives/README.md` and `00-retrospective-writing-guide.md`; `docs/testing/index.md`; generic operational skills; the consumer template, installer, standalone validators, tests, optional consumer hook, consumer CI, release workflow, license, and editor configuration.
- Final inventories: source has 135 files excluding disposable output and dependency/VCS directories. A fresh default installation has 73 files (71 copied files plus installer-created origin/ignore metadata), with no engine, missions, plugin, old corpus, package/workspace files, Git metadata, source Plans, source daily log, or source bug notes. The final `_tmp/` was removed as disposable output.
- Synchronization: removed the historical Plan exemption inventory/branch, engine drift/reference/timeliness exceptions, and package CI paths; migrated the former corpus-backed legacy-schema assertion to temporary source fixtures; added explicit source deletion/preservation negative controls; rewrote current README/context/design/architecture/helper guidance and aligned consumer CI plus release verification.
- Final mechanical checks run serially after the completed phase and verification edits: `node tools/plan-status.mjs --check docs/plans/2026-12-09-0100-personal-template-only-cleanup-plan.md` exited 0 with receipt/requirement integrity PASS and not closure-ready; remaining reasons are the intentionally unchecked Phase 4 exit criteria, missing coordinator-recorded executor identity, and required independent closure acceptance. `node tools/plan-status.mjs --check docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` then exited 0 with receipt/requirement integrity PASS and closure-ready, with its bytes unchanged.
- Coordinator handoff: record the actual independent executor session id, assess and tick the remaining Phase 4 exit criteria only if satisfied, and dispatch a closure auditor distinct from both the existing draft reviewer and that executor. The executor added no Closure dispatch or acceptance.

## Draft Review Record

- dispatch review #review-20261209-2026-12-09-0100-personal-template-only-cleanup-plan-1-37f47930 to agent-01a2598d-37f4-7930-8a18-61d2c65743d8
- Iteration 1 outcome: changes-required. The reviewer required file-level rather than wholesale generic-directory deletion, separated active dependencies from negative-control/history literals, scoped reference claims, added immutable/hash evidence and named consumer bug notes, and required both Plans' mechanical checks. The Plan was revised without changing requirement v002 or expanding deletion authority.
- dispatch review #review-20261209-2026-12-09-0100-personal-template-only-cleanup-plan-2-37f47931 to agent-01a2598d-37f4-7930-8a18-61d2c65743d8
- 2026-12-09：iteration 2，共识 pass #review-20261209-2026-12-09-0100-personal-template-only-cleanup-plan-2-37f47931
- Reviewer: agent-01a2598d-37f4-7930-8a18-61d2c65743d8, independent draft reviewer only. All deletion/preservation, dependency/history, hashing, and mechanical-check blockers are resolved. No execution or closure approval is implied.

## Verification

- pass installer 2026-12-09-final-cleanup-installer exit=0
- Evidence: exact command `node --test tools/install-age.test.mjs tools/install-age.integration.test.mjs`; 55 tests, 55 passed, 0 failed, 5 suites; nonzero discovery confirmed.
- pass shell 2026-12-09-final-cleanup-shell exit=0
- Evidence: exact command `bash tools/check-install-age.sh`; 28 assertions passed.
- pass workflow 2026-12-09-final-cleanup-workflow exit=0
- Evidence: exact command `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`; 46 tests, 46 passed, 0 failed. Includes temporary-fixture legacy-schema rejection and explicit source deletion/preservation controls.
- pass consumer 2026-12-09-final-cleanup-consumer exit=0
- Evidence: exact command `node tools/verify-consumer.mjs`; fixed aggregate PASS with installer 55/55, shell 28/28 assertions, workflow 46/46, guards 5/5, consumer 3/3, and aggregate self-tests 3/3. Every Node child reported nonzero discovery.
- pass docs 2026-12-09-final-cleanup-docs exit=0
- Evidence: exact command `node tools/check-doc-timeliness.mjs`; 75 docs scanned, no configured syntax findings. This is a syntax guard, not semantic freshness proof.
- pass refs 2026-12-09-final-cleanup-refs exit=0
- Evidence: exact command `node tools/check-doc-references.mjs`; 79 active docs scanned, classifications were 238 local, 0 external, 43 example, 1 source, 0 optional-source, with zero failures and no engine classification/exemption.
- pass requirements 2026-12-09-final-cleanup-requirements exit=0
- Evidence: exact command `node tools/requirement-status.mjs --check`; `requirement-status: PASS` for the v001→v002 lifecycle and both preserved current Plans.
- Immutable proof: final v001 Markdown body SHA-256 is `1fd821722d1d9fa7f50ffcbe9f1be3516ec2cc938cb791471265e1f6374cfefb`, exactly matching the 6,926-byte pre-deletion body. The complete previous Plan SHA-256 is `d67a62652884c6d1f970fb186b831be9d36d6fb2f7c2c41900c25b33a762fb67`, exactly matching all 27,747 pre-deletion bytes including receipts and binding.
- Append-only proof: the final daily log is 7,560 bytes; its first 5,367 bytes hash to `e14a83484678e1d5d12153a31f2e779500e2803b9cfa643907d611ec9593bf02`, exactly matching the original prefix. Only 2,193 bytes were appended; no earlier entry was rewritten.
- Final source/fresh-install inventory proof: 135 source files excluding disposable/dependency/VCS directories and 73 fresh-installed files. Explicit absence checks passed for engine, missions, plugin, roadmaps/articles, historical Plan subdirectories, package/workspace files, Git metadata, and source execution records. Disposable `_tmp/` was removed after the inventory.
- Platform and failure history: Windows host with Node.js v24.16.0 and Bash shell assertions; no platform gate was skipped. A focused pre-final fixture run exposed one Windows/WSL cleanup EPERM; cleanup was hardened and all final serial suites passed. The first fresh-inventory CLI invocation exited 1 because the installer requires an existing target directory; the target was created explicitly and the same installer then exited 0 with 71 copied files. Neither failed attempt is reported as a passing gate.
- Record assessment: no new bug note or durable lesson is warranted for the authorized retirement. The transient cleanup issue is infrastructure flakiness covered by the existing lesson-writing exclusion; durable behavior is enforced by the new source/fixture negative controls. No closure acceptance was added by the executor.

## Closure

- dispatch audit #audit-20261209-2026-12-09-0100-personal-template-only-cleanup-plan-1-1ce179cf to agent-01a259b4-1ce1-79cf-b1a6-c225dab4c05e
- accepted #audit-20261209-2026-12-09-0100-personal-template-only-cleanup-plan-1-1ce179cf: independent auditor agent-01a259b4-1ce1-79cf-b1a6-c225dab4c05e found zero P0/P1/P2 findings; verified 49 deleted paths and 27 preserved items, recomputed all hash/prefix proofs, confirmed a 73-file fresh install with no forbidden assets, and reran installer 55/55, shell 28/28, workflow 46/46, full consumer aggregate, docs 75, refs 79, requirements PASS, plus both Plan checks.

## Deferred But Adjudicated

### Existing Consumer Compatibility Names

- Classification: out-of-scope improvement.
- Why Not Blocking Closure: `install-age`, `age-drift`, `.age-origin.json`, and required `AGE_*` identifiers still perform current installation/drift/validation functions; deleting or renaming them would add churn without removing AGE-only behavior.
- Successor Required: no.
