# .agents/skills — Operational Skills

Canonical operational skills for daily work. Hosts that need another discovery location may mirror these files, but this directory remains the source.

## Current Set

| Skill | One-liner |
| --- | --- |
| `nop-git/` | optional Git operations when metadata exists and the user requests them |
| `nop-grillme/` | structured interview that stress-tests a requirement, Plan, or design |

The `nop-` prefix avoids collisions with skills from other sources. Project-authored skills choose their own consistent prefix.

## Boundary With `docs/skills/`

- `.agents/skills/` contains short operational procedures.
- `docs/skills/` contains review and audit methods referenced by Plans and independent reviewers.

Operational skills do not own business rules or acceptance authority. Keep one concern per skill and place durable product knowledge in owner docs.
