# Document Organization

This guide owns document location, naming, and the separation between current rules and dated records.

## Current Rules And Records

- **Current normative documents** describe the supported baseline: `AGENTS.md`, `docs/context/`, `docs/design/`, `docs/architecture/`, `docs/guides/`, and `docs/skills/`. Update them in place and keep them aligned with implementation.
- **Requirement versions** are self-contained files under `docs/requirements/<topic>/vNNN.md`. Their lifecycle is owned by `docs/guides/requirements-synthesis.md`.
- **Dated records** describe execution or evidence: plans, audits, logs, bug notes, analysis, lessons, testing notes, and discussions.

## Normative Document Rules

1. Do not add changelogs, dated update sections, or narratives about earlier states. Put history in `docs/logs/` or the closing plan.
2. State one fact in one owner document; link elsewhere instead of maintaining parallel rules.
3. Update current design, architecture, and context files in place rather than creating versioned copies.
4. Plan status lives only in plan frontmatter and checkboxes. Requirement status lives in the requirement version and current index. Do not create external status ledgers.
5. Daily logs are append-only files at `docs/logs/{year}/{month}-{day}.md` for days with development activity.

`tools/check-doc-timeliness.mjs` checks configured syntax, not semantic freshness. Descendant read errors fail; absent optional roots are skipped. A specific exemption uses `<!-- timeliness: allow reason="specific reason" -->` near the start of the file.

`tools/check-doc-references.mjs` checks current normative roots, entrypoints, registered skills, and the source template overlay. Backtick paths inside versioned requirement bodies are scope inventories rather than live current-document links; Markdown links remain checked. Use `<!-- doc-ref: example reason="filename illustration" -->` for a concrete illustrative path or label an example fence `md example`. An exemption never covers a whole document.

## Source-Of-Truth Precedence

| Question | Primary source |
| --- | --- |
| What should be built? | The exact active requirement version linked by `docs/requirements/README.md` |
| What is the raw source material? | `docs/input/` and clarification records in `docs/discussions/`, when present |
| Current app behavior? | `docs/design/` |
| Current technical structure? | `docs/architecture/` |
| Database or API truth? | The project's schema and contract files |
| How is this slice executed and accepted? | Its exact-bound file under `docs/plans/` |
| Environment and deployment truth? | Deployment and configuration files |
| What happened, and when? | `docs/logs/`, then audits and bug notes |
| What should future sessions learn? | `docs/lessons/` and `docs/skills/` |

Human decisions own business scope and acceptance authority. When sources conflict, stop behavior-changing work until the responsible current document and requirement are reconciled. AI-authored text cannot loosen autonomy or protected areas without human approval.

## Default Layout

```text
docs/
├── index.md
├── context/
├── guides/
├── requirements/
│   ├── README.md
│   └── <topic>/vNNN.md
├── design/
├── architecture/
├── plans/
├── audits/{year}/
├── lessons/
├── analysis/
├── bugs/
├── logs/{year}/
└── skills/{common,frontend,java}/
```

Plans are flat dated files: `docs/plans/YYYY-MM-DD-HHmm-topic-plan.md`. Do not create plan subdirectories for new work. Existing historical records retain their paths and schema; they are not migrated merely to match current conventions.

## On-Demand Directories

Create these only when the first real content exists, and add their role to `docs/index.md` in the same change:

| Directory | Create when | Naming |
| --- | --- | --- |
| `docs/input/` | raw external material needs retention | preserve the original name; add a date if ambiguous |
| `docs/discussions/` | requirement ambiguity needs durable clarification | `YYYY-MM-DD-HHmm-topic.md` |
| `docs/testing/` | manual or exploratory proof needs retention | `{year}/{month}-{day}.md` |
| `docs/references/` | stable lookup material is not a current rule | stable name |
| `docs/retrospectives/` | a delivered result materially missed expectations | `YYYY-MM-DD-HHmm-topic.md` |
| `docs/examples/` | copyable examples have proven value | `.example.md` suffix |
| `docs/archive/` | a human decides a document is inactive | preserve its relative path |

## Naming Examples

```text example
docs/requirements/user-accounts/v001.md
docs/plans/2026-05-21-1530-user-list-plan.md
docs/logs/2026/05-21.md
docs/testing/2026/05-21.md
docs/discussions/2026-05-21-0900-user-management-scope.md
docs/analysis/2026-05-21-1030-auth-strategy-comparison.md
docs/audits/2026/2026-05-21-1410-document-audit-user-management.md
docs/bugs/01-order-status-double-submit.md
```

Audits and logs use year directories from creation. Testing uses the same pattern. Other collections remain flat unless real volume justifies a documented migration.

## Archive And Workspace Hygiene

Files move into `docs/archive/` only by human decision. AI never archives automatically; when a referenced historical file is missing, inspect the archive before concluding it does not exist.

Use `_tmp/` for disposable scratch output. Do not leave generated files, credentials, or crash logs at the repository root.
