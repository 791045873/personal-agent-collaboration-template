# Requirements Index

Store self-contained implementation-ready versions under `docs/requirements/<topic>/vNNN.md`. Raw material belongs in `docs/input/` when it needs durable retention.

Follow `template/docs/guides/requirements-synthesis.md` for confirmation, immutable bodies, lifecycle pointers, cancellation, and same-day log records. Keep design and architecture as current in-place baselines rather than duplicating them here.

## Active Versions

This table is the only current-version index. Each topic has at most one row, linking its exact active version without duplicating content.

| Topic | Active requirement |
| --- | --- |
| `personal-collaboration-template` | [v003](personal-collaboration-template/v003.md) |

## Validation

```bash
node template/tools/requirement-status.mjs --check
```

The validator rejects duplicate active versions, missing or non-active index targets, aliases, invalid lifecycle pointers, and invalid new Plan bindings. Historical versions remain readable after supersession.
