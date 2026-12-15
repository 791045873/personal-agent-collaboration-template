# Requirements Index

Store self-contained implementation-ready versions under `docs/requirements/<topic>/vNNN.md`. Use `requirement-template.md` as the starting skeleton and follow `docs/guides/requirements-synthesis.md`.

Raw material belongs in `docs/input/` when it needs durable retention. Keep design and architecture as current in-place baselines.

## Active Versions

Add one row when human confirmation activates a requirement version. Each topic has at most one row, linking its exact active version without duplicating content. A cancelled topic has no row.

| Topic | Active requirement |
| --- | --- |

## Validation

```bash
node tools/requirement-status.mjs --check
```

The validator checks this index, version structure, lifecycle pointers, and exact Plan bindings. It requires no Git repository.
