# Plans

Use flat dated files for new non-trivial implementation plans. Format authority: `docs/guides/plan-authoring-and-execution.md`.

- Filename: `docs/plans/YYYY-MM-DD-HHmm-topic-plan.md`.
- Bind one exact requirement version with `requirement: docs/requirements/<topic>/vNNN.md`.
- A new draft uses the current active version in `docs/requirements/README.md`.
- Keep 2–6 phases and one result surface.
- Independent draft review precedes execution; an independent executor implements; a different independent auditor accepts closure.
- Record real verification, the actual executor, and all receipts in the plan.
- Preserved current records retain their original bindings and receipts and are not templates for new work. Earlier schemas receive no source-repository exemption.

```bash
node tools/requirement-status.mjs --check
node tools/plan-status.mjs --list
node tools/plan-status.mjs --unfinished
```
