# Project Context

## Purpose

Static baseline for AI agents: source identity, documentation freshness, technical stack, and real verification commands. Update in place. Active work is read from unfinished Plans in `docs/plans/`, not duplicated here.

## Project Identity

- Project name: `personal-agent-collaboration-template`
- Product type: self-contained personal small-full-stack collaboration template and its source validation/release assets
- Primary users: individuals collaborating with AI on application projects and maintainers of this template
- Documentation freshness: `fresh`

When freshness is `stale` or `unknown`, research and baseline alignment may proceed but product behavior waits for human confirmation. For partially stale areas, implement only slices with a verified fresh requirement, owner docs, codebase route, and code surface. AI cannot mark stale docs fresh or loosen autonomy without human-approved evidence.

## Current Technical Baseline

- Consumer payload: the complete `template/` tree, copied directly into an existing target root including dotfiles.
- Consumer helpers: Node.js ≥ 18 ESM, zero npm runtime dependencies, file-based Markdown/YAML validation.
- Source verification: Node.js built-in test runner. Git CLI and Bash are used only by optional local hook tests and the Git-backed garbled-document fixture.
- Copied targets require no database, external service, autonomous engine, package installation, installer, origin metadata, or Git metadata for validation and closure.

## Source Verification Commands

Run these exact commands from the repository root, serially:

| Key | Purpose | Command |
| --- | --- | --- |
| `workflow` | Requirement, Plan, copied-template, CI/release, and aggregate tests | `node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs` |
| `guards` | Document-guard positive and negative controls | `node --test tools/doc-guards.test.mjs` |
| `consumer` | Complete fixed workflow/guard/consumer/aggregate run | `node tools/verify-consumer.mjs` |
| `docs` | Current normative-document timeliness guard | `node template/tools/check-doc-timeliness.mjs` |
| `refs` | Current source and consumer-template reference guard | `node template/tools/check-doc-references.mjs` |
| `requirements` | Requirement lifecycle and all current source Plan bindings | `node template/tools/requirement-status.mjs --check` |
| `plan` | Active Plan receipt, binding, and execution evidence | `node template/tools/plan-status.mjs --check docs/plans/2026-12-09-0200-agent-copy-template-plan.md` |

All seven are required source gates. Empty test discovery is failure. Focused tests are supplements only. The aggregate fixes workflow, guards, consumer, and aggregate self-test suites and fails on missing tools, omitted suites, failed children, and zero tests. CI and release additionally run independent docs/refs/requirements gates; local runs do not prove hosted execution.

## Optional Layers Currently In Use

- [x] `docs/discussions/`
- [x] `docs/audits/`
- [x] `docs/testing/`
- [x] `docs/analysis/`
- [x] `docs/lessons/`
- [x] `docs/retrospectives/`
- [x] `template/docs/skills/`

## AI Block Conditions

Stop for human input when:

- template payload or copy-contract changes lack the approved consumer Plan and tests;
- an existing target customization would be overwritten without approval;
- no requirement or owner doc describes intended behavior;
- independent draft review, execution, closure audit, or required verification is unavailable;
- a source-of-truth conflict would change user-visible behavior or acceptance scope.

For non-behavioral ambiguity, record assumptions in the responsible document and proceed within the autonomy policy.

## Notes For AI Agents

- Inspect unfinished Plans for active work; do not duplicate that state here.
- Autonomy is gated by freshness and protected areas, not by a separate worklist label.
- AI may correct factual context from live evidence but cannot loosen protected areas or reviewer requirements.
- Consumer closure needs completed counting domains, passing verification, a recorded executor, and distinct independent closure acceptance. No commit or hook is required.
