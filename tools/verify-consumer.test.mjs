import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUITES, REQUIRED_TOOLS, INDEPENDENT_COMMANDS, verifyConsumer, validateSuites, checkConsumerCi, checkRelease } from './verify-consumer.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
test('mandatory suite identities bind workflow, guards, copied consumer and aggregate self-tests', () => {
  assert.deepEqual(SUITES.map((suite) => [suite.id, ...suite.files]), [
    ['workflow', 'tools/plan-status.test.mjs', 'tools/requirement-status.test.mjs', 'tools/workflow-contract.test.mjs', 'tools/consumer-contract.test.mjs', 'tools/verify-consumer.test.mjs'],
    ['guards', 'tools/doc-guards.test.mjs'],
    ['consumer', 'tools/consumer-contract.test.mjs'],
    ['aggregate', 'tools/verify-consumer.test.mjs'],
  ]);
  assert.ok(REQUIRED_TOOLS.includes('template/tools/requirement-status.mjs'));
  assert.ok(REQUIRED_TOOLS.includes('template/tools/plan-status.mjs'));
  assert.ok(!REQUIRED_TOOLS.some((file) => /install-age|age-drift/.test(file)));
});

test('aggregate refuses failed/missing child, missing requirement tool/test, omitted suite and zero coverage', (t) => {
  mkdirSync(join(root, '_tmp/aggregate'), { recursive: true });
  const dir = mkdtempSync(join(root, '_tmp/aggregate/case-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const file of [...REQUIRED_TOOLS, ...SUITES.flatMap((suite) => suite.files)]) {
    mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), 'fixture');
  }
  validateSuites(dir);
  assert.throws(() => verifyConsumer(dir, { suites: SUITES.slice(1) }), /suite identity/);
  const omittedRequirement = SUITES.map((suite) => suite.id === 'workflow' ? { ...suite, files: suite.files.filter((file) => file !== 'tools/requirement-status.test.mjs') } : suite);
  assert.throws(() => verifyConsumer(dir, { suites: omittedRequirement }), /suite identity/);
  assert.throws(() => verifyConsumer(dir, { run: () => ({ status: 1 }) }), /workflow failed/);
  assert.throws(() => verifyConsumer(dir, { run: () => ({ status: null, error: Error('ENOENT') }) }), /ENOENT/);
  assert.throws(() => verifyConsumer(dir, { run: () => ({ status: 0, stdout: '# tests 0\n' }) }), /zero/);
  for (const file of ['template/tools/requirement-status.mjs', 'tools/requirement-status.test.mjs', 'tools/doc-guards.test.mjs']) {
    rmSync(join(dir, file)); assert.throws(() => validateSuites(dir), /Missing required tool\/test/); writeFileSync(join(dir, file), 'fixture');
  }
});

test('CI covers the complete template, source tests and owner docs with four independent gates', () => {
  const text = readFileSync(join(root, '.github/workflows/consumer-contract.yml'), 'utf8');
  assert.ok(checkConsumerCi(root, text) > 80);
  for (const removed of ['install-age', 'age-drift', 'check-install-age', "tools/*.sh", 'docs/guides/**', 'docs/skills/**', '.agents/skills/**']) {
    assert.ok(!text.includes(removed), removed);
  }
  for (const path of ["      - 'template/**'\n", "      - 'tools/*.mjs'\n", "      - 'docs/context/**'\n", "      - 'docs/architecture/**'\n", "      - 'docs/requirements/**'\n"]) {
    assert.throws(() => checkConsumerCi(root, text.replaceAll(path, '')), /missing consumer CI trigger/, path);
  }
  for (const command of ['node tools/verify-consumer.mjs', ...INDEPENDENT_COMMANDS]) {
    assert.throws(() => checkConsumerCi(root, text.replace(`run: ${command}`, 'run: echo omitted')), new RegExp(`Missing consumer CI command: ${command.replace(/[.*]/g, '\\$&')}`));
  }
});

test('release statically requires aggregate, docs, refs and requirements before publication', () => {
  const text = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');
  assert.equal(checkRelease(root, text), true);
  assert.ok(!/install-age|age-drift|check-install-age/.test(text));
  for (const command of ['node tools/verify-consumer.mjs', ...INDEPENDENT_COMMANDS]) {
    assert.throws(() => checkRelease(root, text.replace(`run: ${command}`, 'run: echo omitted')), new RegExp(`Missing release command: ${command.replace(/[.*]/g, '\\$&')}`));
  }
});
