# <project-name> Docs Index

## Purpose

This `docs/` tree is the durable routing surface for `<project-name>`. Start here, read the smallest authoritative files, and keep conclusions in files rather than only in chat.

## Read This First

| If you need to... | Read |
| --- | --- |
| Understand mandatory AI context | `docs/context/project-context.md`, `ai-autonomy-policy.md`, `codebase-map.md` |
| Find current requirements | `docs/requirements/README.md` and its exact active version links |
| Process raw input | `docs/guides/input-processing.md` |
| Clarify ambiguity | `docs/guides/discussion-writing.md`, `.agents/skills/nop-grillme/SKILL.md` |
| Create or change a requirement version | `docs/guides/requirements-synthesis.md` |
| Follow the default development workflow | `docs/guides/application-development-workflow.md` |
| Understand document placement | `docs/guides/doc-organization.md` |
| Understand app behavior | `docs/design/` owner docs |
| Understand technical structure | `docs/architecture/` owner docs |
| Write, execute, review, or close a plan | `docs/guides/plan-authoring-and-execution.md` |
| Run an audit | `docs/guides/audit-execution.md` and the relevant `docs/skills/common/` prompt |
| Hand off a non-trivial change | `docs/guides/change-handoff-checklist.md` |
| Record daily decisions | `docs/guides/log-writing.md` |
| Record exploratory testing | `docs/guides/testing-writing.md` |
| Record a subtle defect or durable lesson | `docs/guides/bug-fix-writing.md`, `docs/guides/lesson-writing.md` |

## Default Path

1. Read context and the exact active requirement.
2. Clarify changing scope and create a new requirement version when needed.
3. Update design and architecture baselines.
4. Route the task and select reusable skills.
5. Create a flat dated plan when triggers apply.
6. Obtain independent draft review, independent execution, real verification, and different independent closure audit.
7. Update owner docs and the actual development day's log; add bug or lesson notes when warranted.

## Directory Roles

- `docs/context/` — mandatory AI context and autonomy.
- `docs/requirements/` — self-contained versions and current active index.
- `docs/design/` — current app-layer behavior.
- `docs/architecture/` — current technical structure.
- `docs/guides/` — current methods.
- `docs/plans/` — flat dated execution plans.
- `docs/audits/` — stored audit evidence.
- `docs/analysis/` — investigations and tradeoffs.
- `docs/lessons/` — durable engineering lessons.
- `docs/bugs/` — defect and root-cause notes.
- `docs/logs/` — daily development decisions.
- `docs/skills/` — reusable prompts and playbooks.

On-demand directories follow `docs/guides/doc-organization.md`: `docs/input/`, `docs/discussions/`, `docs/testing/`, `docs/references/`, `docs/retrospectives/`, `docs/examples/`, and `docs/archive/`.

## Core Principle

Requirements define approved scope; design and architecture define current behavior and structure; plans define execution and acceptance; audits challenge claims; logs and defect notes preserve decisions and evidence.
