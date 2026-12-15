---
status: active
requirement: docs/requirements/personal-collaboration-template/v003.md
verify: [workflow, guards, consumer, docs, refs, requirements, plan]
---

# Agent Copied Self-Contained Template

> Source: `docs/requirements/personal-collaboration-template/v003.md`

## Current Baseline

The source checkout is already limited to the personal collaboration system, but installation still depends on launchers, a manifest, a Node installer, origin/drift metadata, and installer-specific tests. Consumer files are split between the root and `template/`, so an Agent cannot simply copy one complete directory. The human has explicitly chosen to remove installation/drift machinery while retaining requirement and Plan validators. v003 is active; v001/v002 remain superseded history.

## Goals

- Make `template/` the single complete consumer payload that an Agent can copy and initialize using one START document.
- Delete installer launchers, manifest, installer, drift/origin behavior, and installer-specific tests without removing workflow validators.
- Decouple tests, aggregate, CI, release, and current documentation from installation while preserving copied-template and no-Git proof.
- Keep one canonical copy of shared consumer files and preserve all current requirements, completed Plans, logs, and regression records.

## Non-Goals

- No replacement installer, origin/checksum mechanism, automatic upgrade, application generator, engine, or package installation.
- No deletion of requirement/Plan/document validators or independent acceptance rules.
- No deletion or rewriting of requirement versions, completed Plans, earlier log entries, or consumer bug notes.
- No decorative rename of retained validators or aggregate and no Git delivery claim.

## Task Route

- Type: packaging/copy contract + deletion + test/CI/documentation synchronization.
- Owner Docs: requirement v003, root `AGENTS.md`, `docs/context/`, `docs/architecture/`, `template/START-HERE-after-copy.md`, `template/AGENTS.md`, `tools/README.md`, current workflow guides and skills before their canonical move.
- Skill Selection Basis: current plan-audit and closure-audit methods plus copied-template positive/negative controls.

## Infrastructure And Config Prereqs

Node.js and Bash support copied-template requirement-to-closure. Complete source verification also requires Git CLI for optional hook integration tests and the existing Git-backed garbled-document guard test; Git is used only for local test fixtures. The copied target still needs no Git metadata or hook. No package installation, engine, database, or external service is required. Final source-root verification keys bind:

- `workflow`: `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs`
- `guards`: `node --test tools/doc-guards.test.mjs`
- `consumer`: `node tools/verify-consumer.mjs`
- `docs`: `node template/tools/check-doc-timeliness.mjs`
- `refs`: `node template/tools/check-doc-references.mjs`
- `requirements`: `node template/tools/requirement-status.mjs --check`
- `plan`: `node template/tools/plan-status.mjs --check docs/plans/2026-12-09-0200-agent-copy-template-plan.md`

All commands run serially with nonzero test discovery where applicable. The `plan` gate proves receipt/binding integrity before closure and closure-ready afterward; it does not let the executor self-accept. CI and release run the aggregate plus independent docs/refs/requirements checks.

## Phase 1 — Build The Self-Contained Template

Targets: `template/`, shared root consumer docs/skills/tools, `template/START-HERE-after-copy.md`, source routers.
Skill: common/plan-audit-prompt.md

- [x] Fix: before deleting the manifest, record a test-side expected source→consumer mapping and exact payload inventory, including frontend/java shelves as static optional reference content. This is only a regression oracle, not a production manifest or second copy mechanism. Move canonical consumer guides, skills, skeletons, operational skills, validators, document guards, vendored YAML, and optional hook into `template/`; do not retain duplicate canonical root copies. Move `template/docs/testing/known-good-baselines.md` to source testing to avoid expanding the previous payload.
- [x] Fix: make `template/START-HERE-after-copy.md` the sole copy/init authority: copy all contents including dotfiles into an existing target root, report conflicts without overwriting, replace project name, create plan/log/audit locations, and require no manifest or origin metadata. Add static `template/.gitignore` with `.env`, `_tmp/`, and `tmp/`; START requires merging only missing entries into an existing file, preserving all existing bytes and never whole-file overwriting.
- [x] Fix: update root routers to link to the canonical template guides/skills/tools and distinguish real source records from consumer skeletons.
- [x] Proof: compare the complete template and copied result against the pre-deletion exact payload inventory, including static frontend/java shelves; verify no source tests, CI, real requirements, Plans, logs, bug notes, or unintended content and no root/template duplicate canonical guide, skill, or validator. Test new-target `.gitignore`, pre-existing content without a trailing newline, and duplicate entries: original bytes stay unchanged and each required entry appears exactly once.

Exit Criteria:

- [x] An Agent can copy `template/` using only the START instructions and obtain the full collaboration workflow and validators.
- [x] Source and consumer responsibilities are explicit with no duplicated shared maintenance surface.

## Phase 2 — Delete Installation And Drift Machinery

Targets: installer launchers/manifest/installer/drift, installer-specific tests, `template/install/`, retained test fixtures and production helpers.
Skill: common/plan-audit-prompt.md

- [x] Fix: inspect and delete `install-age.sh`, `install-age.cmd`, `install-age.manifest`, `tools/install-age.mjs`, `tools/age-drift.mjs`, `tools/install-age.test.mjs`, `tools/install-age.integration.test.mjs`, `tools/check-install-age.sh`, and installation-only template documentation. Do not delete retained validators or their tests.
- [x] Fix: replace installer-based fixtures with test-local whole-template copies; move the optional hook to `template/.githooks/pre-commit` and update hook tests without making Git mandatory.
- [x] Fix: update retained helper imports/root resolution for both source (`template/tools/`) and copied (`tools/`) execution; remove manifest/source-checkout special cases without weakening guards.
- [x] Proof: copied fixtures contain no installer, manifest, drift, origin, Git metadata, or source records; requirement lifecycle, exact Plan binding, pairwise independence, precise closure-ready matching, and document negative controls still pass. Add a test-local non-empty-target copy helper that reports every conflict and preserves pre-existing custom `AGENTS.md`, hook, ordinary docs, `.env`, and `.gitignore` bytes while copying all non-conflicting payload; do not introduce a production installer.

Exit Criteria:

- [x] No active code or test depends on installation/drift machinery, and no replacement production installer was introduced.
- [x] Requirement and Plan validation works identically from source fixtures and a no-Git copied template.

## Phase 3 — Replace Aggregate, CI, Release, And Usage Guidance

Targets: `tools/{verify-consumer.mjs,verify-consumer.test.mjs,README.md}`, `.github/workflows/`, README/context/architecture/guides/skills, current daily log.
Skill: common/closure-audit-prompt.md

- [x] Fix: remove installer/shell suites and manifest-derived behavior from the aggregate while retaining fixed workflow/guard/consumer/aggregate suites, required-tool checks, failed-child detection, omitted-suite detection, and zero-discovery failures.
- [x] Fix: update CI triggers and release verification for `template/**`, source tests/owner docs, aggregate, and independent docs/refs/requirements gates before publication. Add static negative controls for removed CI template/test/owner paths and for a release missing aggregate, docs, refs, or requirements commands; do not claim hosted execution locally.
- [x] Fix: rewrite current usage and architecture docs around Agent copy/init, static template payload, preserved custom files, and direct validators; remove profile/origin/drift instructions only from current docs, not historical evidence.
- [x] Proof: run `workflow`, `guards`, and `consumer`, then `docs`, `refs`, `requirements`, and `plan`; record actual counts, copied-fixture inventory, and any limitations.

Exit Criteria:

- [x] Aggregate, CI, and release validate the copied template and current source without installer-specific steps or manifest dependencies.
- [x] Root and template current documentation provide one coherent Agent-copy path and retain independent acceptance.

## Phase 4 — Final Copy Proof And Independent Closure

Targets: final source/copy inventories, this Plan, current daily log, any warranted bug/lesson note.
Skill: common/closure-audit-prompt.md

- [x] Proof: rerun every verification key serially from the final tree and demonstrate an Agent-style whole-template copy into a fresh no-Git target, including dotfiles, direct requirement validation, and a complete independent Plan closure fixture.
- [x] Proof: before the first file move/deletion, record SHA-256 and byte counts for complete v001/v002 files, both completed Plans, all four preserved consumer bug notes, and the existing daily-log prefix. At closure independently recompute them: every preserved file is byte-identical and the log retains the exact original prefix with only trailing additions. This Plan remains at its original path and no canonical shared file was duplicated or omitted; no Git metadata is used for these proofs.
- [x] Fix: resolve all in-scope broken imports, references, stale tests, missing payload files, and unintended source-record copying before closure; otherwise leave the Plan active.
- [x] Add: append the human installer-removal decision, material copy-contract decisions, actual verification evidence, and bug/lesson assessment to the daily log. The executor records identity but does not add closure acceptance.

Exit Criteria:

- [x] All counting domains and verification keys pass, the executor is recorded, and source/copy inventories satisfy v003.
- [x] Current docs and daily log are synchronized; this Plan is ready for a closure auditor distinct from reviewer and executor.

## Execution

- Executor: agent-01a25a34-323a-7014-b067-d7fbc4549b92
- Independent executor session evidence: `sess-a0f5ba8c-e97e-4733-8ebb-35f6ae3850df`. The coordinator recorded the actual dispatched agent id; the executor did not add closure acceptance.
- Landed the single 80-file `template/` payload, deleted only authorized installation/drift machinery, moved the optional hook to `template/.githooks/pre-commit`, and retained all requirement/Plan/document validators. Root canonical guide/skill/validator duplicates are absent.
- `tools/template-test-fixture.mjs` freezes the pre-deletion 79-entry source→consumer map plus static `.gitignore` as an 80-file exact oracle. Whole-copy tests prove dotfiles, static frontend/java shelves, no source records/tests/CI/origin, non-empty-target conflict reporting and preservation, non-conflicting copies, new/no-final-newline/duplicate `.gitignore` cases, optional local-Git hook behavior, and no-Git independent Plan closure.
- Final serial gates: workflow 50/50; guards 6/6; aggregate workflow 50/50 + guards 6/6 + consumer 6/6 + aggregate self-tests 4/4; docs 80 files; refs 80 active docs; requirements PASS; active Plan integrity PASS. Every exit code was 0. Local static CI/release controls do not claim GitHub-hosted execution.
- Final preservation recomputation exited 0: all eight protected requirement/Plan/bug files matched the baseline bytes and SHA-256 exactly. The 8,292-byte log prefix retained SHA-256 `87f6e4b16fa6d08bf0491510f605514add7bdf1f397354a9ba56a1d01db76e18`; the final 9,866-byte log contains only a trailing addition. This Plan stayed at its original path. No Git metadata was used for these proofs.

### Pre-Change Preservation Baseline

Recorded by the independent executor before the first file move or deletion. SHA-256 and byte counts cover each complete file; the daily-log value is its complete original prefix.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `docs/requirements/personal-collaboration-template/v001.md` | 7057 | `46b98d1570308d3d18998d043bc0110b1c01264e5507de7c88a8d809017e951e` |
| `docs/requirements/personal-collaboration-template/v002.md` | 7377 | `50c0fb71f97c42173a1263c254d793865f889f69f758d11b611faf82ec4f2c2b` |
| `docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` | 27747 | `d67a62652884c6d1f970fb186b831be9d36d6fb2f7c2c41900c25b33a762fb67` |
| `docs/plans/2026-12-09-0100-personal-template-only-cleanup-plan.md` | 23243 | `e341ac7eddb2db405fa673d400b7493c5d59b2d53ed7793d87fc3543facc422f` |
| `docs/bugs/2026-11-17-0200-consumer-install-safety.md` | 6651 | `3ee44900ea99b747d0c367647341fc1d624a75b01c0e59e1a1f0eb1bc9502d61` |
| `docs/bugs/2026-11-17-0210-consumer-plan-delivery.md` | 3716 | `bf2beb801a170a026f4c1b9020e96105923817e245da4f242495fe00673eefe8` |
| `docs/bugs/2026-11-17-0220-consumer-guard-false-greens.md` | 4398 | `d006f55445b868f4b6919e02d01d4e1618debcaef7c033fc9a63b05e1395f589` |
| `docs/bugs/2026-12-09-0000-reviewer-executor-independence-bypass.md` | 3995 | `69cde903c5e8b2a44e60c039a118169cec2d62b8e087efed95a91b5ce146716a` |
| `docs/logs/2026/12-09.md` original prefix | 8292 | `87f6e4b16fa6d08bf0491510f605514add7bdf1f397354a9ba56a1d01db76e18` |

## Draft Review Record

- dispatch review #review-20261209-2026-12-09-0200-agent-copy-template-plan-1-61917e4c to agent-01a25a1e-6191-7e4c-9d61-af2dc42b8053
- Iteration 1 outcome: changes-required. The reviewer required static/merge-safe `.gitignore`, non-empty-target conflict proof, pre-change hashes for all preserved records, a pre-deletion payload oracle with static skill shelves and an explicit `.pi` boundary, release static negative controls, and correct optional Git CLI test scoping. The Plan was revised without expanding deletion beyond installer/drift machinery. An earlier reviewer session could not access read tools and returned no verdict; it is not counted as acceptance.
- dispatch review #review-20261209-2026-12-09-0200-agent-copy-template-plan-2-61917e4d to agent-01a25a1e-6191-7e4c-9d61-af2dc42b8053
- Iteration 2 outcome: changes-required only for the prerequisite wording: the Git-backed garbled-document guard test also needs Git CLI. The Plan now scopes Git to local hook/guard fixtures while copied-target closure remains Git-free; all earlier findings were accepted as resolved.
- dispatch review #review-20261209-2026-12-09-0200-agent-copy-template-plan-3-61917e4e to agent-01a25a1e-6191-7e4c-9d61-af2dc42b8053
- 2026-12-09：iteration 3，共识 pass #review-20261209-2026-12-09-0200-agent-copy-template-plan-3-61917e4e
- Reviewer: agent-01a25a1e-6191-7e4c-9d61-af2dc42b8053, independent draft reviewer only. The reviewer reread the current disk text and confirmed every finding resolved; an intermediate response based on stale text was explicitly retracted. No execution or closure approval is implied.

## Verification

- pass workflow exec-agent-copy-20261209-final exit=0
- pass guards exec-agent-copy-20261209-final exit=0
- pass consumer exec-agent-copy-20261209-final exit=0
- pass docs exec-agent-copy-20261209-final exit=0
- pass refs exec-agent-copy-20261209-final exit=0
- pass requirements exec-agent-copy-20261209-final exit=0
- pass plan exec-agent-copy-20261209-final exit=0

## Closure

- dispatch audit #audit-20261209-2026-12-09-0200-agent-copy-template-plan-1-18a678d9 to agent-01a25a4e-18a6-78d9-bcbf-4dff2bbb9624
- accepted #audit-20261209-2026-12-09-0200-agent-copy-template-plan-1-18a678d9: independent auditor agent-01a25a4e-18a6-78d9-bcbf-4dff2bbb9624 found zero P0/P1/P2 findings; verified the exact 80-file payload with no root canonical duplicates or source-only content, safe copy/conflict/dotfile behavior, deleted installer/drift assets, preserved history hashes/log prefix, CI/release negative controls, and reran workflow 50/50, guards 6/6, full aggregate, docs 80, refs 80, requirements PASS, and Plan integrity.

## Deferred But Adjudicated

### Optional `.pi` Mirror

- Classification: out-of-scope improvement.
- Why Not Blocking Closure: `.pi/skills/` is derived output, not canonical template content; the self-contained payload keeps only `.agents/skills/`. An Agent may derive a `.pi` mirror on explicit user request while preserving parity, but no automatic bridge or duplicate canonical copy is provided.
- Successor Required: no.

### Existing Consumer Origin Files

- Classification: out-of-scope improvement.
- Why Not Blocking Closure: existing target projects may contain legacy `.age-origin.json`; this change removes generation and drift handling but does not migrate or delete files inside existing consumer projects.
- Successor Required: no.
