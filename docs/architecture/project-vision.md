# Project Vision

## Direction

Provide a small, self-contained collaboration template whose requirements can evolve without losing independent review, real verification, or durable project memory.

## Principles

1. **Keep the consumer payload complete.** The canonical `template/` tree contains every file an Agent must copy, including dotfiles and standalone validators.
2. **Keep validation standalone.** Node.js built-ins and vendored YAML parsing are sufficient; Bash and Git CLI are optional source-test conveniences, not copied-target prerequisites.
3. **Keep requirements versioned.** Confirmed bodies are immutable, new scope creates a new version, and every new Plan binds the exact active version.
4. **Keep acceptance independent.** Draft reviewer, executor, and closure auditor are pairwise distinct; no self-acceptance fallback exists.
5. **Keep copying non-destructive.** Existing custom files remain byte-preserved, `.gitignore` is append-only for missing entries, and no automatic upgrade or migration occurs.
6. **Keep source records out of consumers.** Real requirements, Plans, logs, bug notes, tests, CI, and release assets remain in the source checkout.

## Non-Goals

- No application generator, autonomous engine, package installer, or prescribed application stack.
- No production installation script, manifest, origin/checksum metadata, drift mechanism, or automatic migration.
- No replacement of independent human/Agent acceptance with tool-derived self-approval.
