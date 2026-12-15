# Codebase Map

## Purpose

Compact map of the live repository. Keep it current enough to route common work without turning it into an architecture document.

## Entry Points

Replace placeholders from live evidence.

| Area | Path | Notes | Last Verified | Confidence |
| --- | --- | --- | --- | --- |
| Frontend app | `<path>` | `<notes>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Backend app | `<path>` | `<notes>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Shared code | `<path>` | `<notes>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Tests | `<path>` | `<notes>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Config | `<path>` | `<notes>` | `<YYYY-MM-DD>` | `<high | medium | low>` |

## Common Change Routes

| Task Type | Start Here | Then Check | Verification | Last Verified | Confidence |
| --- | --- | --- | --- | --- | --- |
| Add page/screen | `<path>` | `<path>` | `<command>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Add API/handler | `<path>` | `<path>` | `<command>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Change model/schema | `<path>` | `<path>` | `<command>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Change permissions | `<path>` | `<path>` | `<command>` | `<YYYY-MM-DD>` | `<high | medium | low>` |
| Fix UI behavior | `<path>` | `<path>` | `<command>` | `<YYYY-MM-DD>` | `<high | medium | low>` |

## Large Or Fragile Files

| Path | Risk | Preferred Approach |
| --- | --- | --- |
| `<path>` | `<risk>` | `<approach>` |

## Project-Specific Search Hints

- Plan inventory: `node tools/plan-status.mjs --list`; unfinished query: `--unfinished`.
- Requirement and exact Plan bindings: `node tools/requirement-status.mjs --check`.
- Use file patterns: `<example glob>`.
- Use content anchors: `<important function/type/component names>`.
- Avoid editing generated files: `<paths or none>`.

## Update Rule

Update this map when entry points, common code, or test locations move. Verify stale or low-confidence rows against live imports before relying on them. Protected-area and cross-module work updates the affected route before implementation.
