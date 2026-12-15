# Requirement Version Template

Copy this skeleton to `docs/requirements/<topic>/vNNN.md`; do not edit confirmed versions to change scope.

```md example
---
status: draft
version: 1
created: YYYY-MM-DD
---

# <Topic> Requirement v001

## Goal

## In Scope

## Out Of Scope

## Main Flow

## Business Rules

## Roles / Permissions

## Edge Cases

## Open Questions

## Acceptance Criteria
```

After human confirmation, set `status: active`, add the exact file to the `## Active Versions` table in `docs/requirements/README.md`, and record the transition in the daily log. New confirmed scope creates a new self-contained version with lifecycle pointers.
