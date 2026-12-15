// Test-only whole-template copy support. This is not shipped in template/ and is not a production installer.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Frozen before install-age.manifest was deleted: legacy source -> consumer destination.
// It is a regression oracle only; runtime copying uses the complete template/ tree.
export const SOURCE_TO_CONSUMER = Object.freeze(Object.fromEntries([
  ['template/AGENTS.md', 'AGENTS.md'],
  ['template/START-HERE-after-copy.md', 'START-HERE-after-copy.md'],
  ['template/docs/index.md', 'docs/index.md'],
  ['template/docs/context/project-context.md', 'docs/context/project-context.md'],
  ['template/docs/context/ai-autonomy-policy.md', 'docs/context/ai-autonomy-policy.md'],
  ['template/docs/context/codebase-map.md', 'docs/context/codebase-map.md'],
  ['docs/context/README.md', 'docs/context/README.md'],
  ['docs/guides/README.md', 'docs/guides/README.md'],
  ['docs/guides/doc-organization.md', 'docs/guides/doc-organization.md'],
  ['docs/guides/application-development-workflow.md', 'docs/guides/application-development-workflow.md'],
  ['docs/guides/requirements-synthesis.md', 'docs/guides/requirements-synthesis.md'],
  ['docs/guides/input-processing.md', 'docs/guides/input-processing.md'],
  ['docs/guides/discussion-writing.md', 'docs/guides/discussion-writing.md'],
  ['docs/guides/plan-authoring-and-execution.md', 'docs/guides/plan-authoring-and-execution.md'],
  ['docs/guides/audit-execution.md', 'docs/guides/audit-execution.md'],
  ['docs/guides/change-handoff-checklist.md', 'docs/guides/change-handoff-checklist.md'],
  ['docs/guides/bug-fix-writing.md', 'docs/guides/bug-fix-writing.md'],
  ['docs/guides/lesson-writing.md', 'docs/guides/lesson-writing.md'],
  ['docs/guides/log-writing.md', 'docs/guides/log-writing.md'],
  ['docs/guides/testing-writing.md', 'docs/guides/testing-writing.md'],
  ['docs/guides/coding-conventions.md', 'docs/guides/coding-conventions.md'],
  ['docs/guides/doc-maintenance-checklist.md', 'docs/guides/doc-maintenance-checklist.md'],
  ['template/docs/requirements/README.md', 'docs/requirements/README.md'],
  ['template/docs/requirements/requirement-template.md', 'docs/requirements/requirement-template.md'],
  ['docs/plans/README.md', 'docs/plans/README.md'],
  ['docs/design/README.md', 'docs/design/README.md'],
  ['docs/design/app-overview.md', 'docs/design/app-overview.md'],
  ['template/docs/design/domain-design-guidelines.md', 'docs/design/domain-design-guidelines.md'],
  ['docs/design/feature-inventory.md', 'docs/design/feature-inventory.md'],
  ['template/docs/design/flow-overview.md', 'docs/design/flow-overview.md'],
  ['docs/design/roles-and-permissions.md', 'docs/design/roles-and-permissions.md'],
  ['template/docs/architecture/README.md', 'docs/architecture/README.md'],
  ['docs/architecture/api-response-conventions.md', 'docs/architecture/api-response-conventions.md'],
  ['docs/architecture/integration-and-transaction-patterns.md', 'docs/architecture/integration-and-transaction-patterns.md'],
  ['template/docs/architecture/module-boundaries.md', 'docs/architecture/module-boundaries.md'],
  ['template/docs/architecture/project-vision.md', 'docs/architecture/project-vision.md'],
  ['template/docs/architecture/system-baseline.md', 'docs/architecture/system-baseline.md'],
  ['docs/audits/README.md', 'docs/audits/README.md'],
  ['docs/analysis/README.md', 'docs/analysis/README.md'],
  ['docs/lessons/README.md', 'docs/lessons/README.md'],
  ['template/docs/bugs/README.md', 'docs/bugs/README.md'],
  ['docs/logs/index.md', 'docs/logs/index.md'],
  ['docs/skills/README.md', 'docs/skills/README.md'],
  ['docs/skills/common/bug-diagnosis-prompt.md', 'docs/skills/common/bug-diagnosis-prompt.md'],
  ['docs/skills/common/closure-audit-prompt.md', 'docs/skills/common/closure-audit-prompt.md'],
  ['docs/skills/common/code-quality-audit-prompt.md', 'docs/skills/common/code-quality-audit-prompt.md'],
  ['docs/skills/common/code-refactor-discovery-prompt.md', 'docs/skills/common/code-refactor-discovery-prompt.md'],
  ['docs/skills/common/code-refactor-prompt.md', 'docs/skills/common/code-refactor-prompt.md'],
  ['docs/skills/common/design-doc-audit-prompt.md', 'docs/skills/common/design-doc-audit-prompt.md'],
  ['docs/skills/common/development-wisdom-gate-prompt.md', 'docs/skills/common/development-wisdom-gate-prompt.md'],
  ['docs/skills/common/document-audit-prompt.md', 'docs/skills/common/document-audit-prompt.md'],
  ['docs/skills/common/index-routing-audit-prompt.md', 'docs/skills/common/index-routing-audit-prompt.md'],
  ['docs/skills/common/multi-dimensional-audit-prompt.md', 'docs/skills/common/multi-dimensional-audit-prompt.md'],
  ['docs/skills/common/open-ended-audit-prompt.md', 'docs/skills/common/open-ended-audit-prompt.md'],
  ['docs/skills/common/plan-audit-prompt.md', 'docs/skills/common/plan-audit-prompt.md'],
  ['docs/skills/common/requirement-gap-retrospective-prompt.md', 'docs/skills/common/requirement-gap-retrospective-prompt.md'],
  ['docs/skills/common/spec-conformance-coverage-audit-prompt.md', 'docs/skills/common/spec-conformance-coverage-audit-prompt.md'],
  ['docs/skills/common/state-machine-business-review-prompt.md', 'docs/skills/common/state-machine-business-review-prompt.md'],
  ['docs/skills/frontend/README.md', 'docs/skills/frontend/README.md'],
  ['docs/skills/frontend/component-design-review-prompt.md', 'docs/skills/frontend/component-design-review-prompt.md'],
  ['docs/skills/frontend/exploratory-e2e-testing-prompt.md', 'docs/skills/frontend/exploratory-e2e-testing-prompt.md'],
  ['docs/skills/java/README.md', 'docs/skills/java/README.md'],
  ['docs/skills/java/api-and-transaction-design-review-prompt.md', 'docs/skills/java/api-and-transaction-design-review-prompt.md'],
  ['docs/skills/java/backend-regression-audit-prompt.md', 'docs/skills/java/backend-regression-audit-prompt.md'],
  ['docs/skills/java/java-performance-profiling-and-iteration-prompt.md', 'docs/skills/java/java-performance-profiling-and-iteration-prompt.md'],
  ['docs/skills/java/java-hotpath-allocation-and-algorithm-prompt.md', 'docs/skills/java/java-hotpath-allocation-and-algorithm-prompt.md'],
  ['docs/skills/java/java-memory-leak-and-concurrency-perf-prompt.md', 'docs/skills/java/java-memory-leak-and-concurrency-perf-prompt.md'],
  ['.agents/skills/README.md', '.agents/skills/README.md'],
  ['.agents/skills/nop-git/SKILL.md', '.agents/skills/nop-git/SKILL.md'],
  ['.agents/skills/nop-grillme/SKILL.md', '.agents/skills/nop-grillme/SKILL.md'],
  ['tools/check-docs-garbled.mjs', 'tools/check-docs-garbled.mjs'],
  ['tools/check-doc-references.mjs', 'tools/check-doc-references.mjs'],
  ['tools/check-doc-timeliness.mjs', 'tools/check-doc-timeliness.mjs'],
  ['tools/code-stats.mjs', 'tools/code-stats.mjs'],
  ['tools/requirement-status.mjs', 'tools/requirement-status.mjs'],
  ['tools/plan-status.mjs', 'tools/plan-status.mjs'],
  ['tools/consumer-ledger.mjs', 'tools/consumer-ledger.mjs'],
  ['tools/vendor/js-yaml.mjs', 'tools/vendor/js-yaml.mjs'],
  ['template/install/githooks/pre-commit', '.githooks/pre-commit'],
]));

export const PAYLOAD_ORACLE = Object.freeze([...Object.values(SOURCE_TO_CONSUMER), '.gitignore'].sort());

export function listFiles(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full, base) : [full.slice(base.length + 1).split('\\').join('/')];
  }).sort();
}

export function requiredGitignoreEntries(bytes) {
  const lines = bytes.toString('utf8').split(/\r?\n/);
  return ['.env', '_tmp/', 'tmp/'].filter((entry) => !lines.includes(entry));
}

export function mergeGitignore(path) {
  const original = existsSync(path) ? readFileSync(path) : Buffer.alloc(0);
  const missing = requiredGitignoreEntries(original);
  if (!missing.length) return { original, changed: false };
  let separator = '';
  if (original.length && !original.toString('utf8').endsWith('\n')) separator = '\n';
  const suffix = Buffer.from(`${separator}${missing.join('\n')}\n`);
  writeFileSync(path, Buffer.concat([original, suffix]));
  return { original, changed: true };
}

// Test-local Agent-style copy: all conflicts are reported, every existing file wins,
// and non-conflicting payload is still copied. No origin, manifest, or production CLI exists.
export function copyTemplate(templateRoot, target) {
  const conflicts = [];
  for (const relative of listFiles(templateRoot)) {
    const destination = join(target, relative);
    if (existsSync(destination)) {
      if (statSync(destination).isFile()) conflicts.push(relative);
      continue;
    }
    mkdirSync(dirname(destination), { recursive: true });
    cpSync(join(templateRoot, relative), destination);
  }
  mergeGitignore(join(target, '.gitignore'));
  return conflicts.sort();
}
