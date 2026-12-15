---
name: git
description: Daily Git discipline for repositories that use Git — staged-diff review, commits, rebase, and history search. Use only when the workspace has Git metadata and the user requests a Git operation.
---

# Git Discipline

Git is optional for the personal collaboration workflow. Requirement and Plan validation and independent closure do not need Git. Never initialize a repository or create a commit merely to satisfy those checks.

## Before A Commit

1. Confirm `.git` metadata exists and the user requested the commit.
2. Inspect `git status` and `git diff --cached`; stage only files belonging to the requested change.
3. Keep unrelated accepted work separate and never include unaccepted edits silently.
4. Never stage `.env`, secrets, keys, crash logs, generated data, or `_tmp/`.
5. Read hook output and do not bypass a failure without understanding it.
6. Use a concise conventional-commit subject and record actual verification in the body when useful.

## Branches And History

- Use short-lived branches only when isolation or review requires them; delete merged branches.
- Never rewrite pushed or shared history without explicit human approval.
- Resolve conflicts by understanding both sides; never choose hunks blindly.
- Do not run destructive reset or clean commands without listing exactly what would be lost and obtaining approval.

Useful read-only commands:

```bash
git log --oneline -- <path>
git log -S "<string>" --oneline
git log -p --follow -- <path>
git blame -L <a>,<b> -- <file>
git show <sha> --stat
```

## Verification Before Commit

- Narrow filters prove only what they select; shared entry points require the affected module suite.
- Zero selected tests is failure.
- Never cite a killed, cached, or unrun suite as passing proof.
- Record actual commands, exit codes, and test counts in the owning Plan or test record.

## Hygiene

Use `git status` before and after non-trivial operations. Name stashes by purpose. Preserve user work and unrelated untracked files. Cross-repository fixes belong in the responsible source repository and require their own verification.
