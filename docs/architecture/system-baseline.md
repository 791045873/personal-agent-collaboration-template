# System Baseline

Record the current supported implementation baseline for the personal collaboration template.

## Runtime Stack

| Layer | Technology | Version Pin / Notes |
| --- | --- | --- |
| Consumer validators | Node.js ESM | ≥ 18; built-in modules only |
| Automated source tests | Node.js built-in test runner | No test-framework package dependency |
| Optional hook/garbled fixtures | Bash and Git CLI | Source tests only; copied closure needs neither |
| YAML parsing | Vendored `template/tools/vendor/js-yaml.mjs` | Zero-install shared parser |
| Consumer state | Markdown and YAML frontmatter | File-based; no database, external service, or origin metadata |

There is no source package manifest, workspace manager, application runtime, or required frontend/backend stack. Consumers choose their own application technologies.

## Data / State Sources

| Concern | Source | Format |
| --- | --- | --- |
| Requirement scope | `docs/requirements/<topic>/vNNN.md` | Markdown with YAML frontmatter |
| Current requirement index | `docs/requirements/README.md` | Markdown table |
| Plan execution and receipts | `docs/plans/YYYY-MM-DD-HHmm-topic-plan.md` | Markdown with YAML frontmatter |
| Daily decisions | `docs/logs/{year}/{month}-{day}.md` | Append-only Markdown |
| Disposable test output | `_tmp/` | Recreated by tests; not a project asset |

## Deployment / Distribution

- `template/` is the complete consumer payload. An Agent copies its full contents, including dotfiles, into an existing target root using only `template/START-HERE-after-copy.md`.
- Existing target files win conflicts; `.gitignore` preserves original bytes and gains only missing required entries. No installer, manifest, origin file, drift helper, or replacement copy CLI exists.
- Frontend/java skill shelves ship as static optional reference content; `.pi` mirrors are not distributed.
- `.github/workflows/consumer-contract.yml` runs the source/copy aggregate and independent docs/refs/requirements gates.
- `.github/workflows/release.yml` repeats those four gates before creating a tag-triggered GitHub Release.
- Copying, validation, and closure need no package installation, autonomous engine, or Git metadata. The optional consumer hook is an additional check, not a closure dependency.

## Verification Baseline

Use the seven exact commands in `docs/context/project-context.md`. All source gates run serially from the final tree; test-based gates must discover nonzero tests.
