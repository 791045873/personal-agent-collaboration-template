# Personal Agent Collaboration Template

[中文版本](README.zh.md)

A lightweight documentation and validation scaffold for personal, small full-stack projects whose requirements change frequently. It helps a human and AI share durable requirements, current design and architecture, independently reviewed plans, real verification, closure evidence, and daily development memory without a heavyweight process.

This is not an application generator and does not prescribe a frontend, backend, database, package manager, or deployment stack.

## Core Contract

1. Preserve raw material in `docs/input/` when it needs durable retention.
2. Clarify ambiguity and write a self-contained requirement at `docs/requirements/<topic>/vNNN.md`.
3. Activate the confirmed version and link it from `docs/requirements/README.md`. Changed confirmed scope creates a new version; the old body remains intact.
4. Maintain current app behavior in `docs/design/` and technical structure in `docs/architecture/`.
5. When planning triggers apply, create a flat dated plan bound to the exact requirement version.
6. Use independent draft review, independent execution, real verification, and a closure auditor distinct from both reviewer and executor.
7. Update owner docs and `docs/logs/{year}/{month}-{day}.md` on each actual development day.

No autonomous runner is required. The standalone helpers validate requirement versions, Plan bindings, receipts, actor independence, and verification evidence without requiring Git metadata.

## Copy And Initialize

Read **`template/START-HERE-after-copy.md`**, the sole copy/init authority. Copy the complete contents of `template/`, including `.agents/`, `.githooks/`, and `.gitignore`, into an existing target project root. Do not create a nested `template/` directory and do not copy source tests, CI, real requirements, Plans, logs, or bug notes.

There is no installer, manifest, profile flag, origin metadata, drift check, automatic upgrade, or replacement installation script. Report conflicting target files and preserve their existing bytes. Copy non-conflicting payload and merge only missing `.env`, `_tmp/`, and `tmp/` entries into an existing `.gitignore` without rewriting its original content.

The frontend and java skill shelves are included as static optional reference content. A `.pi` mirror is not distributed.

## First Development Session

1. Follow the copied `START-HERE-after-copy.md` to replace placeholders and create plan/log/audit locations.
2. Fill `docs/context/project-context.md` with project identity, stack, and real verification commands. Placeholder commands cannot support a success claim.
3. Fill `docs/context/codebase-map.md` and adjust `docs/context/ai-autonomy-policy.md` without weakening required independent acceptance.
4. Create the first requirement from `docs/requirements/requirement-template.md`, confirm it, and add its exact active-version index row.
5. Follow `docs/guides/application-development-workflow.md` and `docs/guides/plan-authoring-and-execution.md`.

Run validators directly from copied `tools/`. A Git hook is supplied as an optional additional check. Requirement and Plan validation and closure do not depend on Git initialization, commits, or hooks.

## What Is Copied

- `AGENTS.md` and `docs/index.md` — agent operating contract and router.
- `docs/context/` — identity, verification, autonomy, and codebase map.
- `docs/requirements/` — active-version index and requirement skeleton, not real source requirements.
- `docs/design/` and `docs/architecture/` — current owner-doc skeletons.
- `docs/guides/` — requirement, plan, audit, logging, testing, and maintenance methods.
- `docs/plans/`, `docs/audits/`, `docs/logs/` — execution and evidence locations.
- `docs/skills/` and `.agents/skills/` — reusable methods and operational skills.
- `tools/` — requirement/Plan validators, document guards, and vendored YAML.
- `.gitignore` and `.githooks/pre-commit` — local ignores and an optional hook.

## Source Repository Boundary

This checkout contains the complete consumer template, real source records, source regression tests, and CI/release assets. Canonical consumer guides, skills, and validators live only under `template/`. Source-only verification and real execution records are not copied into consumers.

See `docs/architecture/template-vs-realproject-boundary.md` for the distribution contract and `tools/README.md` for source and copied helper commands.

## Development Principles

- One fact has one owner document.
- Confirmed requirement history is immutable.
- Small low-risk edits may use the documented no-plan path; contract and cross-surface work may not.
- Independent review and closure cannot be replaced by self-acceptance.
- Verification reports actual commands, exit codes, test counts, and scope.
- Preserved requirement history and current records remain intact; current guidance changes in place.

## License

MIT
