# Source Verification Tools

Root `tools/` contains source-only tests, the aggregate, and a test-local copy fixture. Consumer validators and document guards have one canonical home in `template/tools/`; after a whole-template copy they are available as `tools/` in the target project. Both layouts use Node.js ≥18 ESM with no npm runtime dependencies.

## Copied Consumer Validation

Run from a copied project root:

```bash
node tools/requirement-status.mjs --check
node tools/plan-status.mjs --list
node tools/plan-status.mjs --unfinished
node tools/plan-status.mjs --check docs/plans/<dated-plan-file>.md
node tools/check-doc-timeliness.mjs
node tools/check-doc-references.mjs
```

- `requirement-status.mjs` validates the active index, version structure, lifecycle pointers, before/after transitions, flat Plan layout, and exact requirement bindings.
- `plan-status.mjs` validates receipt pairing, counting domains, verification keys, and declared actor independence. Derived closure requires no Git metadata.
- `consumer-ledger.mjs` is the shared read-only receipt interpreter.
- `check-doc-references.mjs`, `check-doc-timeliness.mjs`, and `check-docs-garbled.mjs` provide document guards.
- `.githooks/pre-commit` is an optional additional check, never a closure prerequisite.

## Source Gates

Run serially from the source repository root:

```bash
node --test tools/plan-status.test.mjs tools/requirement-status.test.mjs tools/workflow-contract.test.mjs tools/consumer-contract.test.mjs tools/verify-consumer.test.mjs
node --test tools/doc-guards.test.mjs
node tools/verify-consumer.mjs
node template/tools/check-doc-timeliness.mjs
node template/tools/check-doc-references.mjs
node template/tools/requirement-status.mjs --check
node template/tools/plan-status.mjs --check docs/plans/2026-12-09-0200-agent-copy-template-plan.md
```

The aggregate fixes workflow, guard, copied-consumer, and aggregate self-test suite identity; rejects missing tools/tests, failed children, omitted suites, and zero discovery; and statically checks CI/release triggers and commands. Test fixtures copy the complete `template/` tree directly, including dotfiles, without a production installer or origin metadata.

## Vendored Library

`template/tools/vendor/js-yaml.mjs` is the zero-install YAML parser shared by validators. Do not add a runtime YAML dependency.
