import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyTemplate, listFiles, PAYLOAD_ORACLE, SOURCE_TO_CONSUMER } from './template-test-fixture.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const template = join(root, 'template');
function run(dir, cmd, args) {
  return spawnSync(cmd, args, { cwd: dir, encoding: 'utf8', timeout: 120000, env: { ...process.env,
    AGE_REPO_ROOT: '', NODE_OPTIONS: '', AGE_ALLOW_LINE_REFS: '0', AGE_ACTIVE_DOC_ROOTS: '', AGE_ACTIVE_DOC_FILES: '' } });
}
const ok = (result) => assert.equal(result.status, 0, `${result.error || ''}\n${result.stdout}\n${result.stderr}`);
function cleanup(dir) {
  if (process.platform === 'win32') {
    const result = spawnSync('bash', ['-lc', 'rm -rf -- "$1"', 'consumer-test-cleanup', dir], { stdio: 'ignore' });
    if (result.status === 0) return;
  }
  rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
}
function put(dir, file, text) { mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), text); }
function scratch(t, name) {
  mkdirSync(join(root, `_tmp/${name}`), { recursive: true });
  const dir = mkdtempSync(join(root, `_tmp/${name}/case-`));
  t.after(() => cleanup(dir));
  return dir;
}
function copyFixture(t, withGit = false) {
  const dir = scratch(t, 'consumer-contract');
  assert.deepEqual(copyTemplate(template, dir), []);
  if (withGit) {
    ok(run(dir, 'git', ['init', '-q']));
    ok(run(dir, 'git', ['config', 'gc.auto', '0']));
    ok(run(dir, 'git', ['add', '--', 'docs/index.md']));
  }
  return dir;
}
function requirementFixture(dir) {
  put(dir, 'docs/requirements/fixture/v001.md', '---\nstatus: active\nversion: 1\ncreated: 2026-12-09\n---\n# Fixture requirement\n');
  put(dir, 'docs/requirements/README.md', '# Requirements Index\n## Active Versions\n| Topic | Active requirement |\n| --- | --- |\n| `fixture` | [v001](fixture/v001.md) |\n');
}

test('template exactly matches the frozen source-to-consumer payload oracle with one canonical copy', () => {
  assert.equal(Object.keys(SOURCE_TO_CONSUMER).length, 79);
  assert.equal(PAYLOAD_ORACLE.length, 80);
  assert.deepEqual(listFiles(template), PAYLOAD_ORACLE);
  for (const [legacySource, destination] of Object.entries(SOURCE_TO_CONSUMER)) {
    assert.ok(existsSync(join(template, destination)), destination);
    if (!legacySource.startsWith('template/')) assert.equal(existsSync(join(root, legacySource)), false, `duplicate canonical source: ${legacySource}`);
  }
  for (const shelf of ['frontend', 'java']) assert.ok(PAYLOAD_ORACLE.some((file) => file.startsWith(`docs/skills/${shelf}/`)));
  for (const forbidden of ['install-age.sh', 'install-age.cmd', 'install-age.manifest', 'tools/install-age.mjs', 'tools/age-drift.mjs',
    'tools/install-age.test.mjs', 'tools/install-age.integration.test.mjs', 'tools/check-install-age.sh', 'template/install']) {
    assert.equal(existsSync(join(root, forbidden)), false, forbidden);
  }
  assert.ok(!listFiles(template).some((file) => /^(?:\.github|\.pi|docs\/testing)\//.test(file)));
  assert.ok(!listFiles(template).some((file) => /(?:^|\/)(?:v\d{3}|\d{4}-\d{2}-\d{2}-.*-plan|\d{2}-\d{2})\.md$/.test(file) && /docs\/(?:requirements|plans|logs|bugs)\//.test(file)));
});

test('whole-template copy includes dotfiles and standalone commands work without Git', (t) => {
  const dir = copyFixture(t);
  assert.equal(existsSync(join(dir, '.git')), false);
  assert.deepEqual(listFiles(dir), PAYLOAD_ORACLE);
  for (const dotfile of ['.gitignore', '.githooks/pre-commit', '.agents/skills/nop-git/SKILL.md', '.agents/skills/nop-grillme/SKILL.md']) {
    assert.ok(existsSync(join(dir, dotfile)), dotfile);
  }
  assert.equal(readFileSync(join(dir, '.gitignore'), 'utf8'), '.env\n_tmp/\ntmp/\n');
  for (const forbidden of ['.age-origin.json', 'install-age.manifest', 'tools/install-age.mjs', 'tools/age-drift.mjs', '.github', 'template']) {
    assert.equal(existsSync(join(dir, forbidden)), false, forbidden);
  }
  for (const script of ['check-doc-references.mjs', 'check-doc-timeliness.mjs']) ok(run(dir, process.execPath, [`tools/${script}`]));
  for (const mode of ['--list', '--unfinished']) ok(run(dir, process.execPath, ['tools/plan-status.mjs', mode]));
  ok(run(dir, process.execPath, ['tools/requirement-status.mjs', '--check']));
  assert.equal(existsSync(join(dir, 'tools/commit-plan.mjs')), false);
  assert.ok(readFileSync(join(dir, 'docs/requirements/README.md'), 'utf8').includes('## Active Versions'));
  assert.ok(readFileSync(join(dir, 'docs/guides/plan-authoring-and-execution.md'), 'utf8').includes('exact requirement'));
});

test('non-empty-target copy reports every conflict, preserves custom bytes and copies non-conflicts', (t) => {
  const dir = scratch(t, 'consumer-conflicts');
  const custom = new Map([
    ['AGENTS.md', 'custom agents without final newline'],
    ['.githooks/pre-commit', '# custom hook without final newline'],
    ['docs/index.md', '# custom ordinary doc without final newline'],
    ['.env', 'TOKEN=keep'],
    ['.gitignore', 'custom-rule'],
  ]);
  for (const [file, bytes] of custom) put(dir, file, bytes);
  const conflicts = copyTemplate(template, dir);
  assert.deepEqual(conflicts, ['.githooks/pre-commit', '.gitignore', 'AGENTS.md', 'docs/index.md']);
  for (const [file, bytes] of custom) {
    if (file !== '.gitignore') assert.equal(readFileSync(join(dir, file), 'utf8'), bytes, file);
  }
  assert.equal(readFileSync(join(dir, '.gitignore'), 'utf8'), 'custom-rule\n.env\n_tmp/\ntmp/\n');
  assert.ok(readFileSync(join(dir, '.gitignore')).subarray(0, 11).equals(Buffer.from('custom-rule')));
  assert.ok(existsSync(join(dir, 'START-HERE-after-copy.md')), 'non-conflicting payload still copied');
  assert.deepEqual(listFiles(dir), [...PAYLOAD_ORACLE, '.env'].sort());
  const merged = readFileSync(join(dir, '.gitignore'));
  copyTemplate(template, dir);
  assert.ok(readFileSync(join(dir, '.gitignore')).equals(merged), 'duplicate entries are not appended');
});

test('gitignore merge preserves a newline-terminated file and existing exact entries', (t) => {
  const dir = scratch(t, 'consumer-gitignore');
  put(dir, '.gitignore', '.env\ncustom\n_tmp/\n');
  copyTemplate(template, dir);
  assert.equal(readFileSync(join(dir, '.gitignore'), 'utf8'), '.env\ncustom\n_tmp/\ntmp/\n');
});

test('optional copied hook validates staged exact-bound plans and changed requirements', (t) => {
  const dir = copyFixture(t, true);
  requirementFixture(dir);
  const plan = 'docs/plans/2026-12-09-0100-fixture-plan.md';
  put(dir, plan, '---\nstatus: draft\nrequirement: docs/requirements/fixture/v001.md\nverify: [test]\n---\n# Fixture\n## Phase 1 — Work\n- [ ] Add: result\n## Phase 2 — Proof\n- [ ] Proof: test\n');
  ok(run(dir, 'git', ['add', '--', plan, 'docs/requirements/README.md', 'docs/requirements/fixture/v001.md']));
  const valid = run(dir, 'bash', ['.githooks/pre-commit']); ok(valid);
  assert.match(valid.stdout, /\[pre-commit\]\[plan-status\] ok:/);
  assert.match(valid.stdout, /\[pre-commit\]\[requirement-status\] ok/);
  const before = readFileSync(join(dir, plan), 'utf8');
  put(dir, plan, before.replace('status: draft', 'status: impossible'));
  ok(run(dir, 'git', ['add', '--', plan]));
  const invalid = run(dir, 'bash', ['.githooks/pre-commit']);
  assert.equal(invalid.status, 1, invalid.stdout + invalid.stderr);
  assert.match(invalid.stdout, /\[pre-commit\]\[plan-status\] DENY:/);
  put(dir, plan, before);
  put(dir, 'docs/requirements/fixture/v002.md', '---\nstatus: active\nversion: 2\ncreated: 2026-12-09\n---\n# Duplicate active\n');
  ok(run(dir, 'git', ['add', '--', plan, 'docs/requirements/fixture/v002.md']));
  const duplicate = run(dir, 'bash', ['.githooks/pre-commit']);
  assert.equal(duplicate.status, 1, duplicate.stdout + duplicate.stderr);
  assert.match(duplicate.stdout, /\[pre-commit\]\[requirement-status\] DENY:/);
});

test('hook retains documented fail-open behavior for a missing plan checker', (t) => {
  const dir = copyFixture(t, true);
  requirementFixture(dir);
  const plan = 'docs/plans/2026-12-09-0100-fixture-plan.md';
  put(dir, plan, '---\nstatus: draft\nrequirement: docs/requirements/fixture/v001.md\nverify: [test]\n---\n# Fixture\n## Phase 1 — Work\n- [ ] Add: result\n## Phase 2 — Proof\n- [ ] Proof: test\n');
  ok(run(dir, 'git', ['add', '--', plan]));
  rmSync(join(dir, 'tools/plan-status.mjs'));
  ok(run(dir, 'bash', ['.githooks/pre-commit']));
});
