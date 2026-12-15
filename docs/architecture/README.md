# Source Architecture

`docs/architecture/` defines the stable technical and distribution baseline for the personal collaboration template source. Consumer application skeletons have their canonical home in `template/docs/architecture/`.

## Owner Doc Map

| Concern | Owner Doc |
| --- | --- |
| Source checkout and complete copied-template boundary | [`template-vs-realproject-boundary.md`](template-vs-realproject-boundary.md) |
| Copy guidance, shared documentation, validators, tests, and CI module boundaries | [`module-boundaries.md`](module-boundaries.md) |
| Long-term product direction and non-goals | [`project-vision.md`](project-vision.md) |
| Current implementation, state, distribution, and release baseline | [`system-baseline.md`](system-baseline.md) |
| Consumer optional HTTP/REST response conventions | `template/docs/architecture/api-response-conventions.md` |
| Consumer optional external integration and transaction safety patterns | `template/docs/architecture/integration-and-transaction-patterns.md` |

## When This Directory Changes

- Add a cross-cutting source technical contract only when it has a current owner and source or distribution behavior.
- Consumer app-layer behavior skeletons belong in `template/docs/design/`; source technical and distribution structure belongs here.
- Keep this directory focused on the current supported baseline, not migration history.
