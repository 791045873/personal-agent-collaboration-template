# Template vs Source-Project Boundary

This document owns the separation between the personal collaboration template source, its complete copied consumer payload, and source-only validation/release assets.

## Audiences

1. **Template source** — this checkout's real requirements, Plans, logs, bug notes, tests, CI, release workflow, and source context.
2. **Consumer payload** — every file under `template/`, including dotfiles, copied into an existing personal project root.
3. **Source verification and release assets** — root `tools/*.test.mjs`, `tools/verify-consumer.mjs`, the test-local fixture helper, and `.github/workflows/`; never copied downstream.

Root context describes this repository. Consumer context, routers, `AGENTS.md`, guides, skills, skeletons, validators, and optional hook have one canonical location under `template/`. Preserved source requirements, Plans, logs, and bug notes are not consumer skeletons.

## Boundary

| Surface | Owner | Contract |
| --- | --- | --- |
| Root `AGENTS.md`, README files, `docs/context/`, `docs/architecture/` | Source entry | Describe this checkout and link to canonical template guidance |
| `template/` | Complete consumer payload | Copy all contents directly; no nested `template/` directory |
| `template/docs/guides/`, `template/docs/skills/`, `template/.agents/skills/` | Canonical consumer methodology | No duplicate canonical roots in the source checkout |
| `template/tools/` | Standalone helpers | Read-only requirement, binding, receipt, independence, closure, and document checks |
| Root tests, aggregate, CI/release | Source-only verification | Prove source and whole-copy behavior without becoming consumer dependencies |

## Agent Copy Contract

1. Follow only `template/START-HERE-after-copy.md` and copy the complete contents of `template/`, including `.agents/`, `.githooks/`, and `.gitignore`, into an existing target root.
2. Report all conflicts and preserve existing custom files by default. Copy non-conflicting files; never overwrite customization without human approval.
3. Replace project-name placeholders only in newly copied files and create plan/log/audit locations when absent.
4. For an existing `.gitignore`, retain all original bytes and append only missing `.env`, `_tmp/`, and `tmp/` entries with a separator when needed. Do not duplicate exact entries.
5. Keep frontend/java skill shelves as static optional reference content. No profile selection, `.pi` mirror, manifest, or second production copy list exists.
6. Run validators directly from copied `tools/`. Do not create origin metadata or perform drift checks. Existing legacy origin files are left untouched.
7. Git and the optional hook are not required for requirement validation, Plan closure, or copying.

## Editing Rules

- A shared methodology or validator change updates its single canonical file under `template/` and the affected source tests/routers.
- Consumer fill-in changes require whole-template and copied-target assertions, including the exact payload oracle and source-record exclusions.
- Tests use test-local filesystem copies rather than source execution records or a production copy CLI.
- Preserved requirement history and current source records remain intact; new consumer Plans use the current exact-requirement schema without source exemptions.

## Verification

```bash
node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs
node --test tools/doc-guards.test.mjs
node tools/verify-consumer.mjs
node template/tools/check-doc-timeliness.mjs
node template/tools/check-doc-references.mjs
node template/tools/requirement-status.mjs --check
node template/tools/plan-status.mjs --check docs/plans/2026-12-09-0200-agent-copy-template-plan.md
```

The aggregate runs fixed workflow, guard, copied-consumer, and aggregate self-test suites with nonzero discovery checks. Consumer CI runs the aggregate and independent docs/refs/requirements commands on relevant source and template changes. Release repeats those four gates before publication. Neither workflow is copied downstream, and local verification does not claim hosted execution.

## Cross-References

- Copy and initialization: `template/START-HERE-after-copy.md`
- Source helper commands: `tools/README.md`
- Consumer workflow: `template/docs/guides/application-development-workflow.md`
