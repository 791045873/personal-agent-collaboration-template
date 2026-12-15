# Documentation Maintenance Checklist

Use this checklist after a non-trivial change to keep repository memory synchronized.

## Always Review

1. The exact bound requirement version and current active index.
2. Relevant owner docs in `docs/design/` and `docs/architecture/`.
3. `docs/context/project-context.md` and `codebase-map.md` when commands or routes changed.
4. The active Plan, related audit evidence, and any testing note.
5. The actual development day's log at `docs/logs/{year}/{month}-{day}.md`.
6. Cross-references affected by a file move or renamed section.

## Change Triggers

- **Requirement change:** create the required self-contained version, update lifecycle pointers and the index, reconcile in-flight Plans, and record the transition in the same day's log.
- **App behavior change:** update the responsible `docs/design/` owner.
- **Technical boundary change:** update the responsible `docs/architecture/` owner and `docs/index.md` if routing changed.
- **Autonomy or protected-area change:** obtain human approval and update `docs/context/ai-autonomy-policy.md`.
- **Subtle defect:** evaluate `docs/bugs/` immediately; a repeated pattern also requires a lesson evaluation.
- **Template distribution change:** update the complete `template/` payload, source copy-fixture tests, and boundary owner doc together.

## Verification Baseline

Use real commands from `docs/context/project-context.md`. Fill placeholders before any success claim. Formal Plans require independent draft review, independent execution, and closure by a different independent auditor.
