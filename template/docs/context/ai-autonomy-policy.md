# AI Autonomy Policy

## Purpose

Define when AI may proceed and when human input is required. AI may make this policy stricter but cannot loosen protected areas, blockers, freshness gates, or independent acceptance without explicit human approval.

## Autonomy Levels

- `implement` — implement after reading the exact requirement, owner docs, and real verification commands.
- `plan-first` — draft the Plan; implementation waits for independent draft acceptance and protected-area approval.
- `ask-first` — ask before code or user-visible behavior changes.
- `research-only` — inspect and propose without changing product behavior.
- `blocked` — wait until the blocker is resolved in files or by human confirmation.

The default for a direct, clearly scoped low-risk request is `implement`, gated by freshness and protected areas. Planning triggers always override that default.

## Reviewer Availability

Set one value:

- Reviewer availability: `<human | subagent | none>`

`human` or `subagent` identifies the available independent review channel. `none` or a placeholder means formal Plans remain open until independent reviewers and a separate closure auditor are available. Cold replay and executor self-review never substitute for acceptance.

## AI May Proceed Without Asking When

- the request is a clearly scoped low-risk edit or an approved Plan covers the work;
- the exact requirement and owner docs describe concrete acceptance criteria;
- verification commands are real;
- freshness and protected-area conditions are satisfied;
- open questions are non-blocking;
- required independent roles are available for a formal Plan.

## AI Must Ask Or Stop Before

- changing ambiguous product scope;
- changing data/model shape, deletion, payment, auth, permissions, deployment, or external integration without owner docs and a test strategy;
- inventing external-system behavior;
- skipping or narrowing required verification;
- closing a Plan with missing independent review, execution, verification, or audit evidence;
- loosening autonomy, protected areas, or blockers without human approval;
- implementing against stale or conflicting sources.

## Protected Areas

Replace placeholders with real entries or explicit `none`. Until then, treat payment, auth/permissions, data deletion, database/model shape, deployment, and external integrations as `ask-first` or `blocked`.

| Area | Rule | Required Evidence |
| --- | --- | --- |
| `<payment>` | ask-first | owner doc + tests |
| `<data deletion>` | ask-first | owner doc + tests |
| `<auth/permissions>` | plan-first | owner doc + tests |

`ask-first` requires human approval before planning or implementation. `plan-first` requires independent draft acceptance and the listed evidence. `research-only` and `blocked` prohibit product-behavior changes.

## Source Of Truth

The human owns business scope, requirement confirmation, and acceptance-authority changes. The exact active requirement and current owner docs outrank Plans and logs for intended behavior; live code and tests establish actual behavior. Conflicts must be reconciled rather than silently resolved by implementation.
