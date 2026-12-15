# Application Development Workflow

## Purpose

This is the default lightweight workflow for personal, small full-stack projects with frequently changing requirements. It preserves human scope authority and independent acceptance without requiring an autonomous runner.

## Default Flow

1. **Read context.** Load `docs/context/project-context.md`, `ai-autonomy-policy.md`, `codebase-map.md`, and `docs/guides/doc-organization.md`.
2. **Preserve input.** Put raw material in `docs/input/` when durable retention is needed. Record behavior-changing ambiguity in `docs/discussions/`.
3. **Confirm a requirement version.** Follow `docs/guides/requirements-synthesis.md`; activate the confirmed self-contained file and link it from `docs/requirements/README.md`.
4. **Update owner docs.** Maintain app behavior in `docs/design/` and technical structure in `docs/architecture/` as current in-place baselines.
5. **Route the task.** Identify affected paths, protected areas, skills, and real verification commands.
6. **Plan when triggered.** Use `docs/guides/plan-authoring-and-execution.md`; bind the exact active requirement in a flat dated file.
7. **Review the draft independently.** Resolve blocking findings before activation and implementation.
8. **Execute independently.** Implement the smallest complete result and keep phase checkboxes accurate.
9. **Verify really.** Run every mapped command with nonzero test discovery. Focused checks supplement the full affected gate.
10. **Audit closure independently.** The auditor differs from both executor and draft reviewer. No self-acceptance or cold-replay substitute is allowed.
11. **Synchronize records.** Update owner docs and `docs/logs/{year}/{month}-{day}.md` for the actual development day; write warranted bug and lesson notes.

## Requirement Changes During Execution

Confirmed bodies do not change. Create a new self-contained version with lifecycle pointers and update the active index. Reconcile each in-flight Plan explicitly: continue the original scope with human approval, revise and independently re-review the Plan, or supersede it with a successor. Never silently retarget its acceptance baseline.

## No-Plan Path

A small low-risk edit may skip a formal Plan only when it affects very few files, has clear existing behavior and tests, and touches no API, data/model, auth, integration, deployment, cross-surface behavior, multiple sessions, large diff, or staged proof. Real verification and daily logging still apply.

## Optional Layers

Use document audits, exploratory testing, retrospectives, stored audit reports, and reusable skills when risk or repetition justifies them. Independent draft review and closure audit are not optional for formal Plans.

## Completion

A formal Plan is complete only through derived evidence: active status, fully checked counting domains, passing required verification, a recorded executor, and paired acceptance from a distinct independent closure auditor. This requires no Git repository or commit.
