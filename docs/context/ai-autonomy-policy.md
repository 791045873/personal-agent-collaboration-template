# AI Autonomy Policy

## Purpose

Define when AI may proceed and when human input is required. AI may make this policy stricter but cannot loosen protected areas, blockers, freshness gates, or independent acceptance without explicit human approval or human-approved owner-doc evidence.

## Autonomy Levels

- `implement` — implement after reading the exact requirement, owner docs, and real verification commands.
- `plan-first` — draft the Plan; implementation waits for independent draft acceptance and protected-area approval.
- `ask-first` — ask before code or user-visible behavior changes.
- `research-only` — inspect and propose without changing product behavior.
- `blocked` — wait until the blocker is resolved in files or by human confirmation.

The default for a clearly scoped low-risk request is `implement`, gated by freshness and protected areas. Planning triggers always override that default.

## Reviewer Availability

- Reviewer availability: `subagent`

Every formal Plan requires an independent draft reviewer, an independent executor, and a closure auditor distinct from both. If any actor is unavailable, keep the Plan open and report the blocker. Cold replay and self-review never substitute for acceptance.

## AI May Proceed Without Asking When

- the request is a clearly scoped low-risk edit or an approved Plan covers the work;
- the exact requirement and owner docs describe intended behavior and acceptance;
- verification commands are real;
- freshness and protected-area conditions are satisfied;
- required independent roles are available for a formal Plan.

## AI Must Ask Or Stop Before

- changing ambiguous product scope or public contracts without an owner doc;
- changing the template payload or copy contract without an approved Plan and tests;
- overwriting an existing target customization;
- implementing against stale or conflicting sources;
- skipping required verification or independent acceptance;
- loosening autonomy or protected areas without human approval.

## Protected Areas

| Area | Rule | Notes |
| --- | --- | --- |
| `template/` payload and `template/START-HERE-after-copy.md` copy contract | `ask-first` | Requires approved scope and whole-copy regression coverage. |
| Existing target customizations | `ask-first` | Conflicts are reported and preserved unless the human explicitly approves overwrite. |
| Independent draft review, execution, and closure acceptance | `ask-first` | Pairwise-distinct actors and real receipts are mandatory. |

## Source-Of-Truth Precedence

1. Human-confirmed decisions.
2. Exact active requirement and current owner docs.
3. Live code and tests.
4. Plans, audits, and logs as execution evidence.
5. Other AI-authored material, which cannot itself loosen autonomy or protected areas.

The human owns business scope, requirement confirmation, overwrite approval, and acceptance-authority changes. Reconcile conflicts explicitly rather than implementing through them.
