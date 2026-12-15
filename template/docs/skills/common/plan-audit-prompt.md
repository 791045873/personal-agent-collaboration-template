# Plan Audit Prompt

Use this prompt for independent draft review before implementation. Every formal Plan requires it.

```text
You are the independent draft reviewer, a cold-start session distinct from the drafter and executor. State this role explicitly.

Run `node tools/plan-status.mjs --check <plan>` first. A dirty binding, receipt, or structural check blocks review.

Read `AGENTS.md`, `docs/index.md`, `docs/requirements/README.md`, the exact requirement version named by the Plan, current design/architecture owner docs, `docs/context/ai-autonomy-policy.md`, and `docs/guides/plan-authoring-and-execution.md`.

Audit the Plan as an execution contract:
- Can a cold executor complete it without chat history?
- Does it bind the exact current active requirement version and preserve confirmed scope?
- Are goals, non-goals, affected paths, and one result surface clear?
- Does it contain 2–6 phases with proof for every exit criterion?
- Are verification commands real, complete, and mapped to explicit `verify` keys?
- Are independent draft review, execution, and a different closure auditor required without fallback?
- Are protected areas, hidden dependencies, requirement gaps, and in-flight reconciliation handled honestly?
- Are skill selection and task routing appropriate?
- Are any defects or failures downgraded into vague follow-ups?

Return findings first, ordered by P0/P1/P2/P3. Every finding includes an anchor, evidence, severity rationale, deduplication, and a fixing Plan or defect-ledger carrier.

Output `VERDICT: pass` only when no blocker or unadjudicated major issue remains. Otherwise output `VERDICT: issues` and the exact required revisions.

Review is read-only. The coordinator records the paired dispatch and conclusion in `## Draft Review Record`; the independent reviewer activates an accepted draft. Draft acceptance is not execution or closure approval.
```
