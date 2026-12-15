# Development Log Writing Guide

## Purpose

The daily log is the decision and adjustment record. Write `docs/logs/{year}/{month}-{day}.md` for every actual development day; no empty log is required for a day without development.

Record:

1. **Human decisions and adjustments** — scope rulings, requirement confirmations, priority changes, and corrections not already fully captured by an owner document.
2. **Material AI decisions** — non-obvious approaches or tradeoffs, with a one-line rationale.
3. **Repeats and oscillations** — rework, failed approaches, and recurring errors that may warrant a bug note, lesson, skill, or check.
4. **Concise verification status** — a reference to the owning Plan or test record, not a duplicate of its command output.

## What Not To Log

Do not restate per-phase progress or reproduce the Plan's verification table. Routine edits with no decision or delivered behavior need no filler entry. The log is lightweight memory, not a second status ledger or normative architecture source.

## Rules

- One file per actual development day at `docs/logs/{year}/{month}-{day}.md`.
- Entries are append-only. Add a new `### YYYY-MM-DD` section at the top for a new entry; never rewrite an older record to change what happened.
- Keep bullets short and link the owning requirement, Plan, design, architecture, bug, or lesson.
- Record requirement lifecycle transitions on the same day as the transition.
- Include the bug-note and lesson assessment at non-trivial handoff, including a considered negative assessment.

## Entry Format

```markdown example
# Development Log - YYYY-MM-DD

### YYYY-MM-DD

- Human decision: <scope or direction ruling> (owner: `docs/requirements/<topic>/vNNN.md`)
- AI decision: <approach> over <alternative> — <one-line rationale>
- Repeat: <recurring failure> — <immediate record or promotion action>
- Verification: <suite and scope> passed; details in `docs/plans/<dated-plan>.md`
- Record assessment: <bug note / lesson written, or why neither is warranted>
```

Create the year directory and daily file with the first real entry. Link plans as `docs/plans/YYYY-MM-DD-HHmm-topic-plan.md`.
