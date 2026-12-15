# Requirement Synthesis Guide

## Purpose

Use this guide to turn raw input into a self-contained, implementation-ready requirement version. Requirements answer what should be built; design and architecture remain current in-place baselines.

## Inputs

- `docs/input/` raw materials, when durable retention is needed
- `docs/discussions/` clarification notes, when ambiguity needs a durable record
- existing `docs/design/` and `docs/architecture/` owner docs
- `docs/requirements/README.md`, the current active-version index

## Versioned Layout

Each topic owns self-contained versions:

```text
docs/requirements/<topic>/v001.md
docs/requirements/<topic>/v002.md
```

The filename and frontmatter `version` must agree. Frontmatter supports only:

| Field | Rule |
| --- | --- |
| `status` | `draft`, `active`, `superseded`, or `cancelled` |
| `version` | positive integer matching `vNNN.md` |
| `created` | `YYYY-MM-DD` |
| `supersedes` | exact path of the preceding version, when one exists |
| `superseded-by` | exact path of the successor; required only on a superseded version |

A topic has at most one active version. `docs/requirements/README.md` links each active version in its `## Active Versions` table and does not duplicate requirement content. The index target must be the exact version file, not an alias, directory, or non-active version. A cancelled topic has no active index entry.

## Confirmation And Change

1. Draft a complete version with concrete scope and acceptance criteria.
2. Obtain human confirmation of the business scope, then mark it active and update the index.
3. Record the transition in the same day's development log.
4. Keep the confirmed body unchanged. Change only lifecycle metadata permitted by the transition.
5. For changed confirmed scope, create a new self-contained version with `supersedes` pointing to the old version. Mark the old version `superseded` and add its `superseded-by` pointer in the same change; update the index and daily log.
6. Cancellation changes only `status` to `cancelled`. Supersession changes only `status` and `superseded-by`; `version`, `created`, `supersedes`, and the body remain immutable.

Draft content may be edited before confirmation. Activation freezes the body. Terminal requirement versions do not return to active use.

## Implementation-Ready Gate

A version is implementation-ready only when:

- in-scope behavior is concrete enough to build without guessing user-visible behavior;
- non-goals are explicit;
- the primary flow is described;
- roles and permissions are covered or explicitly irrelevant;
- data/model and API/integration impacts are covered or explicitly irrelevant;
- empty, loading, error, and permission-denied states are covered where user-visible;
- acceptance criteria are testable;
- open questions are non-blocking or explicitly stop implementation.

Do not hide ambiguity behind polished language. Ask when an unresolved question changes user-visible behavior, data shape, API behavior, permissions, or an external integration.

## Mechanical Checks

```bash
node tools/requirement-status.mjs --check
node tools/requirement-status.mjs --requirements
node tools/requirement-status.mjs --plan docs/plans/<dated-plan-file>.md
node tools/requirement-status.mjs --transition <before.md> <after.md>
```

The repository check validates the index, versions, lifecycle pointers, and new Plan bindings. The transition check compares two snapshots and rejects body or immutable-field changes. Validators are read-only and require no Git metadata.

## Requirement Skeleton

```md example
---
status: draft
version: 1
created: YYYY-MM-DD
---

# <Topic> Requirement v001

## Goal

## In Scope

## Out Of Scope

## Main Flow

## Business Rules

## Roles / Permissions

## Edge Cases

## Open Questions

## Acceptance Criteria
```
