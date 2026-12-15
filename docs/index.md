# Personal Collaboration Template Source Docs Index

## Purpose

This `docs/` tree routes the template source repository and its real records. The complete consumer payload lives under `template/`; source requirements, Plans, logs, bug notes, tests, CI, and release assets are not copied downstream.

## Read This First

| If you need to... | Read |
| --- | --- |
| Copy and initialize a consumer project | `template/START-HERE-after-copy.md` |
| Understand mandatory source AI context | `docs/context/project-context.md`, `docs/context/ai-autonomy-policy.md`, `docs/context/codebase-map.md` |
| Find current source requirements | `docs/requirements/README.md` and its exact active version links |
| Process raw input | `template/docs/guides/input-processing.md` |
| Clarify ambiguity | `template/docs/guides/discussion-writing.md`, `template/.agents/skills/nop-grillme/SKILL.md` |
| Create or change a requirement version | `template/docs/guides/requirements-synthesis.md` |
| Follow the default development workflow | `template/docs/guides/application-development-workflow.md` |
| Understand document placement | `template/docs/guides/doc-organization.md` |
| Understand source technical boundaries | `docs/architecture/system-baseline.md`, `docs/architecture/module-boundaries.md` |
| Understand source and copied-template separation | `docs/architecture/template-vs-realproject-boundary.md` |
| Write, execute, review, or close a plan | `template/docs/guides/plan-authoring-and-execution.md` |
| Run an audit | `template/docs/guides/audit-execution.md` and the relevant `template/docs/skills/common/` prompt |
| Hand off a non-trivial change | `template/docs/guides/change-handoff-checklist.md` |
| Record daily decisions | `template/docs/guides/log-writing.md` |
| Record exploratory testing | `template/docs/guides/testing-writing.md` |
| Record a subtle defect or durable lesson | `template/docs/guides/bug-fix-writing.md`, `template/docs/guides/lesson-writing.md` |

## Default Path

1. Read source context and the exact active requirement.
2. Clarify changing scope and create a new requirement version when needed.
3. Update source architecture and the canonical template owner docs.
4. Route the task and select reusable skills from `template/docs/skills/`.
5. Create a flat dated source Plan when triggers apply.
6. Obtain independent draft review, independent execution, real verification, and different independent closure audit.
7. Update owner docs and the actual development day's source log; add bug or lesson notes when warranted.

## Directory Roles

- `docs/context/` — mandatory source context and autonomy.
- `docs/requirements/` — real self-contained versions and current active index; never consumer skeletons.
- `docs/architecture/` — current source technical structure and distribution boundary.
- `docs/plans/` — real flat dated Plans and preserved records; never copied as consumer content.
- `docs/audits/`, `docs/analysis/`, `docs/lessons/`, `docs/bugs/` — real source evidence and durable notes.
- `docs/logs/` — real append-only source daily decisions.
- `docs/testing/` — source testing notes and baselines.
- `template/docs/guides/` — canonical current consumer methods.
- `template/docs/skills/` — canonical reusable prompts, including static optional frontend/java shelves.
- `template/.agents/skills/` — canonical operational skills.

On-demand consumer directories follow `template/docs/guides/doc-organization.md`. Generic source references, examples, retrospectives, and archive guidance remain source-only unless explicitly added to the reviewed payload.

## Core Principle

Requirements define approved scope; architecture defines current source and distribution behavior; Plans define execution and acceptance; audits challenge claims; logs and defect notes preserve decisions and evidence. The START document alone defines Agent copying and initialization.
