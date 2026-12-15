# Codebase Map

## Purpose

Compact map of the personal collaboration source repository, complete consumer payload, and standalone validation helpers. Verify live imports when a route is uncertain.

## Entry Points

| Area | Path | Notes |
| --- | --- | --- |
| Agent copy/init authority | `template/START-HERE-after-copy.md` | Whole-template copy, conflict preservation, `.gitignore` merge, initialization |
| Complete consumer payload | `template/` | Canonical guides, skills, skeletons, dotfiles, hook, validators, vendored YAML |
| Requirement validation | `template/tools/requirement-status.mjs` | Index, versions, lifecycle transitions, exact Plan bindings |
| Plan validation | `template/tools/plan-status.mjs`, `template/tools/consumer-ledger.mjs` | Receipt integrity, independent actors, derived closure |
| Consumer aggregate | `tools/verify-consumer.mjs` | Source-only fixed suites, nonzero discovery, CI/release static wiring |
| Document guards | `template/tools/check-doc-references.mjs`, `template/tools/check-doc-timeliness.mjs`, `template/tools/check-docs-garbled.mjs` | Source and copied-document checks with dual root resolution |
| Test-local copy support | `tools/template-test-fixture.mjs` | Frozen payload oracle and filesystem-only copy fixture; never distributed |

## Common Change Routes

| Task Type | Start Here | Then Check | Verification |
| --- | --- | --- | --- |
| Change requirement lifecycle | `template/tools/requirement-status.mjs` and `tools/requirement-status.test.mjs` | Plan parser, optional hook, copied fixture | Workflow + consumer + requirements |
| Change consumer docs or skills | Canonical file under `template/` | Source routers, payload oracle, copied reference checks | Workflow + docs + refs + consumer |
| Change copy behavior | `template/START-HERE-after-copy.md` | Test-local whole-copy/conflict/dotfile controls | Workflow + guards + consumer |
| Change CI or release checks | `.github/workflows/consumer-contract.yml`, `.github/workflows/release.yml` | Aggregate managed paths and required commands | Workflow + consumer |

## Large Or Fragile Files

| Path | Risk | Preferred Approach |
| --- | --- | --- |
| `template/tools/requirement-status.mjs` | Lifecycle and current/new-schema boundary | Test every matrix row from temporary fixtures and run the full aggregate |
| `template/tools/consumer-ledger.mjs` | Receipt grammar and derived closure | Keep helpers read-only and standalone |
| `tools/template-test-fixture.mjs` | Exact payload and byte-preservation oracle | Keep test-only; compare the entire template and copied target |

## Project-Specific Search Hints

- Current source Plans: `node template/tools/plan-status.mjs --unfinished`.
- All source requirement and Plan bindings: `node template/tools/requirement-status.mjs --check`.
- The exact copied inventory is the complete file set under `template/`; source execution records and tests are never payload inputs.
