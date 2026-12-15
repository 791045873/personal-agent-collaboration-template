# Project Context

## Purpose

Static baseline for AI agents: identity, documentation freshness, technical stack, and real verification commands. Update in place. Active work is read from unfinished Plans in `docs/plans/`, not duplicated here.

## Companion Context

| File | When to read |
| --- | --- |
| `ai-autonomy-policy.md` | Before code, model, product-behavior, or acceptance changes |
| `codebase-map.md` | When locating code, crossing modules, or entering an unfamiliar area |
| `docs/guides/doc-organization.md` | When ownership or source precedence is unclear |

## Project Identity

- Project name: <project-name>
- Product type:
- Primary users:
- Documentation freshness: `<fresh | partially stale | stale | unknown>`

When freshness is `stale` or `unknown`, research and baseline alignment may proceed but product behavior waits for human confirmation. For partially stale areas, implement only slices with verified fresh requirement, owner docs, codebase route, and code surface. AI cannot mark stale docs fresh or loosen autonomy without human-approved evidence.

## Current Technical Baseline

- Frontend stack:
- Backend stack:
- Database/model source:

## Verification Commands

Replace every placeholder before implementation and success claims.

| Purpose | Command |
| --- | --- |
| Install dependencies | `<fill real command>` |
| Run app locally | `<fill real command>` |
| Typecheck / compile check | `<fill real command or none>` |
| Build | `<fill real command or none>` |
| Lint / static check | `<fill real command or none>` |
| Unit tests | `<fill real command or none>` |
| E2E / integration tests | `<fill real command or none>` |
| Requirement and Plan validation | `node tools/requirement-status.mjs --check` |

## Optional Layers Currently In Use

- [ ] `docs/discussions/`
- [ ] `docs/audits/`
- [ ] `docs/testing/`
- [ ] `docs/skills/`
- [ ] `docs/analysis/`
- [ ] `docs/retrospectives/`
- [ ] `docs/lessons/`

## AI Block Conditions

Stop for human input when verification commands cannot be made real, behavior has no requirement or owner doc, protected data/payment/deletion paths lack tests and expected behavior, independent acceptance is unavailable, or a source-of-truth conflict changes behavior.

For non-behavioral ambiguity, record assumptions in the responsible document and proceed within the autonomy policy.

## Notes For AI Agents

- Inspect unfinished Plans for active work; do not duplicate that state here.
- AI may correct factual context from live evidence but cannot loosen protected areas or independent-review requirements.
- Empty test discovery and narrow filters are not full-gate success.
- Requirement and Plan validation and closure need no Git metadata.
