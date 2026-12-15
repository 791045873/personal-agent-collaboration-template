# Bugs

## Purpose

`docs/bugs/` owns non-obvious bug histories and regression notes — a timeliness library referenced by issue identity.

Writing rules and format: `template/docs/guides/bug-fix-writing.md`.

- fixed non-obvious regressions get a numbered note (`01-short-name.md`) when the library will grow, or dated names otherwise
- every non-trivial bug fix adds or updates automated test coverage (see `template/docs/guides/bug-fix-writing.md`)
- unfixed findings do not live here — assign them to a fixing Plan or a defect-ledger row

## Current Notes

- [Consumer Install Safety](2026-11-17-0200-consumer-install-safety.md) — safe curated installation and conflict handling.
- [Consumer Plan Delivery](2026-11-17-0210-consumer-plan-delivery.md) — lightweight Plan delivery without heavyweight payload machinery.
- [Consumer Guard False Greens](2026-11-17-0220-consumer-guard-false-greens.md) — nonzero discovery and robust guard assertions.
- [Reviewer Executor Independence Bypass](2026-12-09-0000-reviewer-executor-independence-bypass.md) — pairwise role independence, exact closure status matching, and source-plus-copied-template retired-content coverage.
