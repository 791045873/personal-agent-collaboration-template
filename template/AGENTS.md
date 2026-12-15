# AGENTS.md

## Project Intent

`<project-name>` uses a lightweight personal collaboration workflow for a small full-stack project: raw input → clarified versioned requirement → design/architecture → plan when triggered → independent draft review → independent execution and real verification → different independent closure audit → daily log.

The repository is the source of truth; chat is temporary.

## Documentation Map

| Path | Owns |
| --- | --- |
| `docs/index.md` | top-level docs router |
| `docs/context/` | project identity, stack, real verification, codebase routes, autonomy |
| `docs/requirements/` | self-contained versions and current active index |
| `docs/design/` | current app-layer behavior baseline |
| `docs/architecture/` | current technical baseline |
| `docs/plans/` | flat dated execution plans |
| `docs/guides/` | current how-to guides |
| `docs/audits/`, `docs/analysis/`, `docs/lessons/`, `docs/bugs/` | evidence and durable notes |
| `docs/logs/{year}/` | append-only daily development logs |
| `docs/skills/`, `.agents/skills/` | reusable methods and operational skills |

On-demand directories are created only when their first real content exists, following `docs/guides/doc-organization.md`.

## Task Routing

| You are about to... | Read first |
| --- | --- |
| place or name a document | `docs/guides/doc-organization.md` |
| process input or synthesize a requirement | `docs/guides/input-processing.md`, `docs/guides/requirements-synthesis.md` |
| follow the default workflow | `docs/guides/application-development-workflow.md` |
| write, execute, review, or close a plan | `docs/guides/plan-authoring-and-execution.md` |
| run an audit | `docs/guides/audit-execution.md`, `docs/skills/README.md` |
| hand off a non-trivial change | `docs/guides/change-handoff-checklist.md` |
| clarify a fuzzy requirement | `.agents/skills/nop-grillme/SKILL.md` |
| fix a non-obvious bug | `docs/guides/bug-fix-writing.md` |
| distill a repeated failure | `docs/guides/lesson-writing.md` |
| write a daily log or testing note | `docs/guides/log-writing.md`, `docs/guides/testing-writing.md` |
| synchronize docs after a change | `docs/guides/doc-maintenance-checklist.md` |

## Hard Rules

1. **File-in, file-out.** Important inputs, decisions, outputs, and receipts live in files.
2. **Route before code.** Behavior-changing ambiguity becomes a clarified requirement before implementation.
3. **Plan when triggered.** Contracts, data, auth, integration, deployment, multi-module or multi-session work, large diffs, and staged proof require a 2–6-phase plan with one result surface.
4. **Exact requirement binding.** Every new plan binds the current active `docs/requirements/<topic>/vNNN.md`; confirmed bodies are immutable and in-flight changes require explicit reconciliation.
5. **Independence.** Draft review, execution, and closure audit use independent actors. The closure auditor differs from both draft reviewer and executor. No self-acceptance fallback exists.
6. **Current docs stay current.** Normative docs contain no dated history. Owner docs change with delivered behavior.
7. **Daily logging.** Write `docs/logs/{year}/{month}-{day}.md` for each actual development day. Logs are append-only and do not duplicate plan detail.
8. **Verification is real.** Use commands from `docs/context/project-context.md`. Report actual exit codes and test counts; empty discovery and narrow filters are not full-gate success.
9. **Records are timely.** Assess bug and lesson notes when defects or repeated patterns occur; write warranted notes immediately.
10. **Human authority.** Humans own business scope, requirement confirmation, protected-area loosening, and acceptance-authority changes.
11. **Archive is a human decision.** AI never moves records into `docs/archive/` automatically.

## Read This First

1. `docs/context/project-context.md`
2. `docs/context/ai-autonomy-policy.md`
3. The exact active requirement and owner docs routed by `docs/index.md`

## Verification Baseline

Use only real commands from `docs/context/project-context.md`. Fill placeholders before reporting any result. Plan closure needs completed counting domains, passing verification, a recorded executor, and distinct independent closure acceptance; it does not require Git metadata.
