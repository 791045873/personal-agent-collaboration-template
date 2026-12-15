# Module Boundaries

Define ownership boundaries for the personal collaboration source and directly copied template.

## Modules

| Module | Path | Responsibility | Interface |
| --- | --- | --- | --- |
| Copy/init guidance | `template/START-HERE-after-copy.md` | Define complete Agent copy, conflict preservation, `.gitignore` merge, and initialization | Human/Agent instructions; no executable installer |
| Consumer payload | `template/` | Canonical fill-in docs, skills, dotfiles, hook, and validators | Whole-directory copy into an existing target root |
| Shared methodology | `template/docs/guides/`, `template/docs/skills/`, `template/.agents/skills/` | Current collaboration rules and reusable methods | Markdown files copied unchanged except explicit placeholder filling |
| Requirement and Plan validators | `template/tools/requirement-status.mjs`, `template/tools/plan-status.mjs`, `template/tools/consumer-ledger.mjs` | Read-only lifecycle, binding, receipt, independence, and closure checks | Node.js CLI and ESM exports |
| Document guards | `template/tools/check-doc-*.mjs` | Source and copied document hygiene | Node.js CLI and ESM exports with source/copied root resolution |
| Regression controls | Root `tools/*.test.mjs`, `tools/template-test-fixture.mjs`, `tools/verify-consumer.mjs` | Source-only fixed suites and whole-copy verification | Exact commands in project context |
| CI and release | `.github/workflows/consumer-contract.yml`, `.github/workflows/release.yml` | Aggregate plus independent docs/refs/requirements gates | GitHub Actions; not copied downstream |

## Dependency Rules

1. **Agent → consumer**: copy only the complete `template/` tree, preserve existing customizations, and never perform automatic upgrades.
2. **Consumer → validators**: invoke copied `tools/` directly; no manifest, origin metadata, drift helper, package installation, or Git repository is required.
3. **Source tests → consumer validators**: import from `template/tools/`; copied fixtures import the same files as `tools/`.
4. **Aggregate → fixed suites**: run workflow, guards, consumer, and aggregate self-tests with fail-closed discovery and child status.
5. **Consumer → source checkout**: copied targets contain no source tests, CI, real requirements, Plans, logs, bug notes, or duplicate canonical roots.
