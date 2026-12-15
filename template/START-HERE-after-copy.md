# Start Here After Copy

This is the only copy and initialization guide. Complete it before asking AI to implement product behavior. No installer, manifest, origin metadata, package installation, or Git repository is required.

## Copy The Complete Template

1. Create or choose the existing target project root.
2. Copy **all contents** of `template/`, including `.agents/`, `.githooks/`, and `.gitignore`, directly into that root. Do not create a nested `template/` directory.
3. Copy only from `template/`; do not copy source tests, CI, real requirements, Plans, logs, bug notes, or other checkout content.
4. Report every conflicting target file and preserve its existing bytes by default. Do not overwrite customizations without explicit human approval. Continue copying non-conflicting files so the result is complete.
5. Treat `frontend/` and `java/` under `docs/skills/` as static optional reference shelves. Keep or prune them deliberately; no profile flag or copy list is needed.

## Merge `.gitignore` Safely

The supplied `.gitignore` contains `.env`, `_tmp/`, and `tmp/`.

- For a new target, copy it as an ordinary dotfile.
- For an existing `.gitignore`, preserve every original byte and append only missing required entries. Add a separating newline when the original has no trailing newline; never rewrite or whole-file replace it.
- Exact existing entries are not added again. After initialization each required entry appears exactly once unless the human already supplied a custom duplicate arrangement.

## Initialize The Project

1. Replace `<project-name>` placeholders only in newly copied files; never alter a preserved custom file to do so.
2. Create `docs/plans/`, `docs/logs/{year}/`, and `docs/audits/{year}/` when absent. These locations start empty apart from the supplied index files.
3. Fill `docs/context/project-context.md` with project identity, stack, and exact verification commands. A new empty project needs a real toolchain and one nonzero smoke test before verification can be reported.
4. Fill `docs/context/codebase-map.md` from the actual repository.
5. Adjust `docs/context/ai-autonomy-policy.md` without weakening independent draft review, independent execution, and different independent closure audit.
6. Read `docs/guides/doc-organization.md` and customize useful skills against the project's owner docs and verification stack.

## First Requirement

1. Copy `docs/requirements/requirement-template.md` to `docs/requirements/<topic>/v001.md` and complete it.
2. Obtain human confirmation, set `status: active`, and add the exact file to `docs/requirements/README.md` under `## Active Versions`.
3. Record the transition in `docs/logs/{year}/{month}-{day}.md`.
4. Run `node tools/requirement-status.mjs --check`.

## Development And Validation

Follow `docs/guides/application-development-workflow.md`. When planning triggers apply, create a flat dated Plan with an exact requirement binding and follow `docs/guides/plan-authoring-and-execution.md` through independent closure.

Run validators directly from the copied `tools/` directory:

```bash
node tools/requirement-status.mjs --check
node tools/plan-status.mjs --list
node tools/plan-status.mjs --unfinished
node tools/plan-status.mjs --check docs/plans/<dated-plan-file>.md
node tools/check-doc-timeliness.mjs
node tools/check-doc-references.mjs
```

Git initialization is optional. To enable the additional copied hook in a Git repository, run `git config core.hooksPath .githooks`. The hook is not a closure prerequisite. Do not generate `.age-origin.json` or perform drift checks; a legacy origin file in an existing target is simply left untouched.

On-demand directories are created only when their first real content exists, following `docs/guides/doc-organization.md`.
