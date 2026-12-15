# AGENTS.md

## Project Intent

This repository supplies a personal collaboration template for small full-stack projects. The consumer contract is: raw input → clarified versioned requirement → design/architecture → plan when triggered → independent draft review → independent execution and real verification → different independent closure audit → daily log.

The repository is the source of truth; chat is temporary. An Agent copies the complete `template/` contents, including dotfiles, into an existing target root by following `template/START-HERE-after-copy.md`. Copying, validation, and closure require no installer, manifest, origin metadata, autonomous engine, package installation, or Git metadata.

## Documentation Map

| Path | Owns |
| --- | --- |
| `docs/index.md` | top-level source docs router |
| `docs/context/` | source identity, stack, real verification, codebase routes, autonomy |
| `docs/requirements/` | self-contained versioned source requirements and current active index |
| `docs/architecture/` | current source technical and distribution boundaries |
| `docs/plans/` | flat dated source execution plans and preserved current records |
| `template/docs/guides/` | canonical consumer how-to guides |
| `template/docs/design/`, `template/docs/architecture/` | consumer skeletons |
| `docs/audits/`, `docs/analysis/`, `docs/lessons/`, `docs/bugs/` | real source evidence and durable notes |
| `docs/logs/{year}/` | append-only source daily development logs |
| `template/docs/skills/`, `template/.agents/skills/` | canonical reusable methods and operational skills |
| `template/tools/` | canonical standalone validators and document guards |

## Task Routing

| You are about to... | Read first |
| --- | --- |
| copy or initialize the template | `template/START-HERE-after-copy.md` |
| place or name a document | `template/docs/guides/doc-organization.md` |
| process input or synthesize a requirement | `template/docs/guides/input-processing.md`, `template/docs/guides/requirements-synthesis.md` |
| follow the default workflow | `template/docs/guides/application-development-workflow.md` |
| write, execute, review, or close a plan | `template/docs/guides/plan-authoring-and-execution.md` |
| run an audit | `template/docs/guides/audit-execution.md`, `template/docs/skills/README.md` |
| hand off a non-trivial change | `template/docs/guides/change-handoff-checklist.md` |
| clarify a fuzzy requirement | `template/.agents/skills/nop-grillme/SKILL.md` |
| fix a non-obvious bug | `template/docs/guides/bug-fix-writing.md` |
| distill a repeated failure | `template/docs/guides/lesson-writing.md` |
| write a daily log or testing note | `template/docs/guides/log-writing.md`, `template/docs/guides/testing-writing.md` |
| synchronize docs after a change | `template/docs/guides/doc-maintenance-checklist.md` |

## Hard Rules

1. **File-in, file-out.** Important inputs, decisions, outputs, and receipts live in files.
2. **Route before code.** Behavior-changing ambiguity becomes a clarified requirement before implementation.
3. **Plan when triggered.** Contracts, data, auth, integration, deployment, multi-module or multi-session work, large diffs, and staged proof require a 2–6-phase plan with one result surface.
4. **Exact requirement binding.** Every new plan binds the current active `docs/requirements/<topic>/vNNN.md`; confirmed requirement bodies are immutable and in-flight changes require explicit reconciliation.
5. **Independence.** Draft review, execution, and closure audit use the required independent actors. The closure auditor differs from both draft reviewer and executor. No self-acceptance fallback exists.
6. **Current docs stay current.** Normative docs contain no dated history. Owner docs change with delivered behavior; historical records are not rewritten.
7. **Daily logging.** Write `docs/logs/{year}/{month}-{day}.md` for each actual development day. Logs are append-only and record decisions and concise verification references, not duplicated plan detail.
8. **Verification is real.** Use commands from `docs/context/project-context.md`. Report only commands actually run, with exit codes and test counts. Empty discovery, cached claims, and narrow filters are not full-gate success.
9. **Records are timely.** Assess bug and lesson notes when defects or repeated patterns occur; write warranted notes immediately.
10. **Human authority.** Humans own business scope, requirement confirmation, protected-area loosening, acceptance-authority changes, and approval to overwrite existing target customizations.
11. **Archive is a human decision.** AI never moves records into `docs/archive/` automatically.

## Read This First

1. `docs/context/project-context.md`
2. `docs/context/ai-autonomy-policy.md`
3. The exact active requirement and owner docs routed by `docs/index.md`

## Verification Baseline

Use only real commands from `docs/context/project-context.md`. Fill placeholders before reporting any result. Consumer closure needs completed plan counting domains, passing verification, a recorded executor, and distinct independent closure acceptance; it does not require Git metadata.
