# Audit Execution Guide

## Purpose

Audits challenge requirements, plans, implementation claims, and proof. Independent draft review and closure audit are mandatory for every formal plan. Results must live in files, not only in chat.

## Audit Types

1. **Document audit** checks requirement/design/architecture alignment before substantial implementation.
2. **Draft review** checks the plan before activation and execution.
3. **Closure audit** checks live behavior, documentation, and proof after execution.

Multi-dimensional and open-ended prompts may add coverage for high-risk work. They do not replace independent actors.

## Draft Review

The reviewer is independent of the drafter. Read the exact requirement version, current index, owner docs, plan, and autonomy policy. Run `node tools/plan-status.mjs --check <plan>` before substantive review.

Check cold-start executability, scope and non-goals, exact current requirement binding, 2–6 phases, real verification commands, independent role arrangements, hidden dependencies, and proof for every acceptance criterion. A rejected binding or dirty mechanical check blocks acceptance.

Record dispatch and conclusion in the plan's `## Draft Review Record`. The reviewer activates an accepted draft. Review does not authorize the same actor to execute or close it.

## Closure Audit

The auditor differs from both executor and draft reviewer. Read the exact requirement, plan, current owner docs, daily log, changed code, and tests. Re-run or independently inspect the full affected gates.

Check that:

- behavior matches the bound requirement and any in-flight reconciliation;
- all counting domains and verification keys are complete;
- test discovery is nonzero and scoped checks are not presented as full gates;
- owner docs and daily logs are synchronized;
- executor, reviewer, and auditor identities are distinct;
- remaining gaps are explicit and no failure is hidden.

Record paired dispatch and acceptance in `## Closure`. No Git repository, commit, or hook is required for closure. If independent acceptance or proof is unavailable, leave closure open.

## Finding Severity

| Level | Meaning | Effect |
| --- | --- | --- |
| `P0` | unsafe behavior or contract violation | blocks |
| `P1` | major contract, scope, or proof gap | blocks unless explicitly adjudicated |
| `P2` | clarity, consistency, or robustness issue | requires a recorded carrier |
| `P3` | cosmetic nit | may be recorded without a carrier |

A pass has no P0 and no unadjudicated P1 findings.

## Finding Format And Disposition

Every P0–P2 finding includes:

- **Anchor:** file plus section or symbol, not just a line number;
- **Evidence:** quoted or reproduced behavior;
- **Severity rationale:** why the level applies;
- **Why new:** deduplication against existing findings and bug notes;
- **Carrier:** the fixing plan or a defect-ledger row.

The audit report is frozen evidence. Disposition state lives only at its carrier; do not append progress to the report or duplicate it into another status surface. Findings without a carrier block closure.

## Durable Records

Inline plan receipts are sufficient for routine reviews. Store non-trivial, disputed, or reusable audits under `docs/audits/{year}/` with dated filenames. A multi-file audit round may use a dated directory with a README, summary, and domain findings.

Use `docs/skills/` for reusable review methods and `docs/logs/` for concise daily decision references. Do not turn a stored audit into a second plan-status ledger.
