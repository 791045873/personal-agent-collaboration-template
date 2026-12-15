# Change Handoff Checklist

Run this check before handing off a non-trivial change. It supplements, never replaces, independent closure audit.

## Scope And Plan

- [ ] Task routing and all affected owner docs were read.
- [ ] Assumptions and unresolved behavior-changing ambiguity are recorded.
- [ ] The Plan binds the exact current active requirement and uses a flat dated path.
- [ ] Phases are 2–6 with one result surface and proof for every exit criterion.
- [ ] In-flight requirement changes have an authoritative reconciliation.
- [ ] `node tools/requirement-status.mjs --check` and `node tools/plan-status.mjs --check <plan>` pass.

## Verification Reality

- [ ] Every command came from `docs/context/project-context.md` or the accepted Plan and actually ran.
- [ ] Exit codes and nonzero test counts are recorded; no placeholder or cached claim is presented as proof.
- [ ] Focused checks are labeled and were not substituted for the affected module or aggregate gate.
- [ ] Template changes ran the complete consumer aggregate and its negative controls.
- [ ] Failures are fixed or the Plan remains open with an explicit blocker.

## Documentation

- [ ] Current design, architecture, and context match delivered behavior.
- [ ] Each fact has one owner; Plan and requirement status have no duplicate ledgers.
- [ ] Links and file moves were checked with `node tools/check-doc-references.mjs` where applicable.
- [ ] The actual development day's append-only log records decisions and a concise verification reference.
- [ ] Bug-note and lesson needs were assessed and warranted records were written immediately.

## Independence

- [ ] Draft review was independent of the drafter.
- [ ] Execution was independent and the actual executor is recorded.
- [ ] Closure audit is assigned to an actor distinct from both executor and draft reviewer.
- [ ] The executor did not write closure acceptance.

## Workspace

- [ ] Disposable output is confined to `_tmp/`; no credentials or unrelated generated files were added.
- [ ] The result does not depend on unrecorded sibling checkouts, absolute paths, or local state.
- [ ] Every P0–P2 finding has exactly one fixing Plan or defect-ledger carrier.
