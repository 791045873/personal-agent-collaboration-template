#!/usr/bin/env node
// Source-repository contract gate; deliberately not copied into consumers.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from '../template/tools/vendor/js-yaml.mjs';

export const SUITES = [
  { id: 'workflow', command: 'node', files: ['tools/plan-status.test.mjs', 'tools/requirement-status.test.mjs', 'tools/workflow-contract.test.mjs', 'tools/consumer-contract.test.mjs', 'tools/verify-consumer.test.mjs'] },
  { id: 'guards', command: 'node', files: ['tools/doc-guards.test.mjs'] },
  { id: 'consumer', command: 'node', files: ['tools/consumer-contract.test.mjs'] },
  { id: 'aggregate', command: 'node', files: ['tools/verify-consumer.test.mjs'] },
];
export const REQUIRED_TOOLS = [
  'template/START-HERE-after-copy.md', 'template/.gitignore', 'template/.githooks/pre-commit',
  'template/tools/consumer-ledger.mjs', 'template/tools/requirement-status.mjs', 'template/tools/plan-status.mjs',
  'template/tools/check-doc-references.mjs', 'template/tools/check-doc-timeliness.mjs', 'template/tools/check-docs-garbled.mjs',
  'template/tools/code-stats.mjs', 'template/tools/vendor/js-yaml.mjs', 'tools/template-test-fixture.mjs', 'tools/verify-consumer.mjs',
];
export const INDEPENDENT_COMMANDS = [
  'node template/tools/check-doc-timeliness.mjs',
  'node template/tools/check-doc-references.mjs',
  'node template/tools/requirement-status.mjs --check',
];

export function validateSuites(root, suites = SUITES) {
  if (suites.length !== SUITES.length || SUITES.some((expected) => {
    const matches = suites.filter((s) => s.id === expected.id);
    return matches.length !== 1 || JSON.stringify(matches[0]) !== JSON.stringify(expected);
  })) throw Error('Missing/changed mandatory consumer suite identity');
  for (const file of [...REQUIRED_TOOLS, ...suites.flatMap((s) => s.files)]) {
    if (!existsSync(join(root, file)) || !statSync(join(root, file)).isFile()) throw Error(`Missing required tool/test: ${file}`);
  }
}

export function verifyConsumer(root, { suites = SUITES, run = spawnSync } = {}) {
  validateSuites(root, suites);
  for (const suite of suites) {
    const args = ['--test', '--test-reporter=tap', ...suite.files];
    const result = run(process.execPath, args, {
      cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, AGE_REPO_ROOT: '', AGE_ACTIVE_DOC_ROOTS: '', AGE_ACTIVE_DOC_FILES: '', AGE_ALLOW_LINE_REFS: '0' },
    });
    if (result.error || result.status !== 0) {
      if (result.stdout) process.stdout.write(result.stdout);
      if (result.stderr) process.stderr.write(result.stderr);
      throw Error(`${suite.id} failed: ${result.error?.message || `exit ${result.status}`}`);
    }
    if (!/^# tests [1-9]\d*\s*$/m.test(result.stdout || '')) throw Error(`${suite.id}: zero/missing test coverage`);
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    console.log(`[verify-consumer] ${suite.id}: PASS`);
  }
}

function walk(root, dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const file = `${dir}/${e.name}`;
    return e.isDirectory() ? walk(root, file) : [file];
  });
}
const matches = (file, glob) => new RegExp('^' + glob.split('**').map((part) => part.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*') + '$').test(file);

function managedFiles(root) {
  return new Set([
    ...REQUIRED_TOOLS, ...SUITES.flatMap((s) => s.files),
    ...['template', 'docs/context', 'docs/architecture', 'docs/requirements', 'docs/references'].flatMap((dir) => walk(root, dir)),
    ...readdirSync(join(root, 'tools')).filter((p) => /\.mjs$/.test(p)).map((p) => `tools/${p}`),
    'AGENTS.md', 'README.md', 'README.zh.md', 'docs/index.md', 'docs/bugs/README.md',
    '.github/workflows/consumer-contract.yml', '.github/workflows/release.yml',
  ]);
}

function workflowCommands(workflow) {
  return Object.values(workflow.jobs || {}).flatMap((job) => (job.steps || []).map((s) => s.run || ''));
}
function assertCommands(commands, label) {
  for (const command of ['node tools/verify-consumer.mjs', ...INDEPENDENT_COMMANDS]) {
    if (!commands.some((s) => s.split('\n').includes(command))) throw Error(`Missing ${label} command: ${command}`);
  }
}

export function checkConsumerCi(root, text = readFileSync(join(root, '.github/workflows/consumer-contract.yml'), 'utf8')) {
  const workflow = load(text);
  const managed = managedFiles(root);
  for (const event of ['push', 'pull_request']) {
    const paths = workflow.on?.[event]?.paths;
    if (!Array.isArray(paths) || !paths.length || paths.some((p) => typeof p !== 'string' || p === '**' || p.startsWith('!'))) throw Error(`Invalid ${event} consumer CI paths`);
    const missing = [...managed].filter((file) => !paths.some((glob) => matches(file, glob)));
    if (missing.length) throw Error(`${event}: missing consumer CI trigger: ${missing.join(', ')}`);
  }
  assertCommands(workflowCommands(workflow), 'consumer CI');
  return managed.size;
}

export function checkRelease(root, text = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8')) {
  assertCommands(workflowCommands(load(text)), 'release');
  return true;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { verifyConsumer(fileURLToPath(new URL('../', import.meta.url))); }
  catch (e) { console.error(`[verify-consumer] ${e.message}`); process.exitCode = 1; }
}
