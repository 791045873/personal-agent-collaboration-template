# Reviewer Executor Independence Bypass

- 日期：2026-12-09
- 归属：consumer Plan receipt and independent-role validation
- 关联：`docs/plans/2026-12-09-0000-personal-collaboration-template-plan.md` Closure Findings

## Problem

The consumer receipt interpreter allowed the same actor to perform independent draft review and execution. A separate auditor could still make the derived closure appear valid, violating the required reviewer/executor independence. The no-Git test also used a substring status assertion that accepted `not closure-ready` as evidence of `closure-ready`, allowing the defect to escape the green suite.

## Reproduction

Create an otherwise complete Plan with `ses_execute` in both the review dispatch and `## Execution`, while keeping a different closure auditor. The previous interpreter reported `deliveryReady=true`. In the installed scaffold, the previous no-Git assertion also matched the negated status text produced by an invalid Plan.

## Diagnostic Method

The independent closure auditor compared the declared role matrix with `interpretPlan`. The implementation checked auditor-versus-reviewer and auditor-versus-executor only after an audit dispatch, but had no reviewer-versus-executor comparison. Reading the no-Git assertion showed that `/closure-ready/` matches both affirmative and negated lines. Direct fixtures reproduced both behaviors; no speculative engine investigation was needed.

## Root Cause

- The role-independence checks covered only two edges of the required three-actor relationship.
- The no-Git test asserted a substring rather than the exact successful status line, so its green result did not prove the intended state.
- The retired-content scan covered installed Markdown but not the complete current source skills tree, leaving an unregistered prompt outside mechanical detection.

## Fix

Reject receipt integrity whenever the latest reviewer and recorded executor are identical, independently of the existing auditor checks. Require an exact `^closure-ready$` line and explicitly reject `not closure-ready`; use the same invalid installed Plan to prove both actor rejection and the old false-green channel. Delete the exact retired AGE prompt and scan every current source skill Markdown file, in addition to fresh-installed files.

## Tests

- `tools/plan-status.test.mjs`: direct reviewer=executor rejection while preserving separate auditor independence checks (level: unit).
- `tools/workflow-contract.test.mjs`: current-source skills scanning and exact status matching (level: unit contract); installed reviewer=executor rejection and affirmative/negated controls in a real scaffold (levels: integration and end-to-end).
- Full workflow and consumer aggregate commands in the owning Plan prove these controls with nonzero discovery (levels: integration and end-to-end).

## Affected Artifacts

- `tools/consumer-ledger.mjs:104` — mandatory reviewer-versus-executor receipt check.
- `tools/plan-status.test.mjs:65-71` — direct independence regression fixture.
- `tools/workflow-contract.test.mjs:12-14` — exact affirmative and negated status-line matchers.
- `tools/workflow-contract.test.mjs:65-72` — complete current-source skills scan.
- `tools/workflow-contract.test.mjs:87-111` — installed no-Git proof, actor negative control, and false-green control.
- `docs/skills/common/age-practice-gap-audit-prompt.md:1-162` — exact retired current-normative prompt removed; no historical corpus was deleted.

## Notes For Future Refactors

- Check all pairwise independence edges explicitly; adding a new actor must expand the role matrix rather than reuse the existing auditor checks.
- Status assertions must distinguish affirmative and negated lines. Include a negative control that demonstrates the former matcher would have produced a false green.
- Retired-content guards must cover both current source and installed scopes; absence from a manifest is not proof of absence from current instructions.
