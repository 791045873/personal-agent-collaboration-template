# Plan Authoring And Execution Guide

## Purpose

A plan is the execution contract for a non-trivial slice. Every new plan binds one exact requirement version and follows independent draft review, independent execution, real verification, and closure audit by a different independent auditor.

## When A Plan Is Required

Write a plan when work changes API, data/model, auth, integration, deployment, or public contract behavior; changes multiple feature surfaces or shared modules; spans sessions; touches more than 5 files or roughly 200 lines; or needs staged proof.

Small low-risk edits may skip a plan when they affect very few files, have clear existing behavior and tests, and touch none of those surfaces. Even without a plan, run real verification and write the daily log when a development decision or delivered change warrants it.

A plan has 2–6 phases and one result surface. Split work that needs unrelated closure criteria; do not spread one accepted result across multiple plans.

## Cold-Start Continuity

Chat is temporary. The plan and repository files must let a fresh executor start without conversation history:

1. Name the exact requirement, owner docs, affected paths, and real verification commands.
2. Record scope decisions in files before implementation.
3. Keep phase checkboxes current; keep reasoning in the plan and decisions in the daily log without duplicating progress.
4. Resume by rereading the complete plan and requirement, not by recalling chat.

## Exact Requirement Binding

New plans are flat dated files under `docs/plans/` and contain `requirement: docs/requirements/<topic>/vNNN.md`. They do not contain `mission` or `work-item` fields.

A new draft binds the active version currently linked in `docs/requirements/README.md`. Missing, dangling, directory, alias, non-active, and non-current targets are invalid.

Plan categories follow this matrix:

| Category | Requirement binding |
| --- | --- |
| New draft | Must be the current indexed active version |
| Active or held, still incomplete | An active binding continues; a superseded binding requires `## Requirement Reconciliation`; other states are invalid |
| Completed requirement-bound history | The original active or superseded binding remains valid |
| Cancelled, superseded, or deferred | Readable history, never closure-ready |

An in-flight reconciliation records exactly one decision and its human authority:

```md example
## Requirement Reconciliation
- Decision: continue-original
- Authority: <human decision record or approver>
```

The alternatives are:

- `revise-and-re-review`: revise the plan and add `- Review: #review-...` naming the latest accepted independent draft-review receipt.
- `supersede-with-successor`: add `- Successor: docs/plans/<dated-successor-plan>.md`, then mark the old plan `superseded`.

Never silently move an in-flight acceptance baseline to a newer requirement.

## Independent Roles

1. A reviewer independent of the drafter reviews and accepts the draft before implementation.
2. An independent executor implements, checks off completed items, runs verification, and records `- Executor: <actual-session-id>` in `## Execution`.
3. A closure auditor distinct from both executor and draft reviewer audits the result and records acceptance.

If any independent role is unavailable, leave the plan open and report the blocker. Self-review and cold replay are not acceptance substitutes. Receipts are declared evidence, not identity authentication.

## Frontmatter

The supported subset is flat scalar keys and single-level flow string arrays. Do not use nested objects, block scalars, anchors, or duplicate keys.

| Field | Rule |
| --- | --- |
| `status` | `draft`, `active`, `held`, `cancelled`, `superseded`, or `deferred`; completion is derived and `completed` is not written for new work |
| `requirement` | required exact requirement version path |
| `verify` | nonempty unique command keys, each bound to an exact real command in prerequisites or project context |
| `hold` | required only while `status: held` |
| `group`, `failures` | optional coordination or attribution metadata; not required for ordinary plans |

```yaml example
---
status: draft
requirement: docs/requirements/user-accounts/v001.md
verify: [test]
---
```

## Body And Counting Domains

Required sections:

```md example
# <Plan title>

> Source: docs/requirements/<topic>/vNNN.md

## Current Baseline
## Goals
## Non-Goals
## Task Route
## Infrastructure And Config Prereqs
## Phase 1 — <Result>
## Phase 2 — <Proof>
## Execution
## Draft Review Record
## Verification
## Closure
## Deferred But Adjudicated
```

- Each phase contains column-0 checkboxes typed `Fix`, `Add`, `Decision`, `Proof`, or `Follow-up`, with explicit targets and skill selection where relevant.
- `## Closure Findings` is an optional counting domain for audit-rework items.
- Checkboxes outside phases and `Closure Findings` are structural errors. Code fences do not count.
- Every exit criterion needs verifiable proof. No in-scope item may be hidden behind vague follow-up language.
- `## Draft Review Record`, `## Verification`, and `## Closure` are append-only receipt regions.

## Receipts

| Record | Form |
| --- | --- |
| Review dispatch | `- dispatch review #review-<run>-<plan>-<iteration>-<nonce8> to <session-id>` |
| Review conclusion | `- <date>：iteration <n>，共识 pass #review-<same-id>` |
| Audit dispatch | `- dispatch audit #audit-<run>-<plan>-<round>-<nonce8> to <session-id>` |
| Audit acceptance | `- accepted #audit-<same-id>: conclusion and evidence` |
| Verification | `- pass <command-key> <run-id> exit=0` |

The receipt id is the final token of dispatch and review-conclusion lines. Use lowercase accepted review verdict tokens recognized by the tool. Keep annotations on separate lines. Run the mechanical checker after every receipt edit.

## Status Flow

1. Draft against the current active requirement.
2. Obtain paired independent draft-review acceptance; the reviewer activates the plan.
3. The independent executor implements and ticks only landed items.
4. Run every verification command and record actual pass lines with real exit codes.
5. Update current owner docs and `docs/logs/{year}/{month}-{day}.md` for the actual development day.
6. A different independent auditor records paired closure acceptance.

`held` requires a reason. Terminal states do not revive; create a successor plan instead. Completion derives from active status, fully checked counting domains, passing verification, a known executor, and accepted independent closure. Terminal plans never become closure-ready.

## Commands

```bash
node tools/requirement-status.mjs --check
node tools/plan-status.mjs --check docs/plans/<dated-plan-file>.md
node tools/plan-status.mjs --list
node tools/plan-status.mjs --unfinished
```

Validation and closure checks are read-only and require no Git repository, commit, or hook. A narrow focused test supplements but never replaces the affected module or aggregate gate. Empty test discovery is failure.

## Closure Record Evaluation

Before handoff, assess separately whether the work warrants a bug note in `docs/bugs/` or a durable lesson in `docs/lessons/`. Write warranted records immediately and record the assessment in the daily log. Do not add closure acceptance on the executor's own behalf.

## Plan Skeleton

```md example
---
status: draft
requirement: docs/requirements/<topic>/v001.md
verify: [test]
---

# <Plan title>

> Source: docs/requirements/<topic>/v001.md

## Current Baseline

## Goals

## Non-Goals

## Task Route

- Type: <classification>
- Owner Docs: <paths>
- Skill Selection Basis: <reason or none>

## Infrastructure And Config Prereqs

<dependencies and exact verification command mapping>

## Phase 1 — <Result>

Targets: <paths>
Skill: <skill or none>

- [ ] Add: <implementation>
- [ ] Proof: <positive and negative verification>

Exit Criteria:

- [ ] <observable result>
- [ ] <owner-doc and log synchronization>

## Phase 2 — <Proof>

- [ ] Proof: <full affected gate>

Exit Criteria:

- [ ] <acceptance evidence>

## Execution

- Executor: <actual-session-id>

## Draft Review Record

## Verification

## Closure

## Deferred But Adjudicated
```
