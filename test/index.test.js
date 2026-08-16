import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const output = execFileSync(process.execPath, ['src/index.js', 'fix failing tests and update release notes'], {
  cwd: process.cwd(),
  encoding: 'utf8'
});

const parsed = JSON.parse(output);

test('suggests bug and release labels', () => {
  assert.deepEqual(parsed.suggestedLabels, ['bug', 'release']);
});

test('suggests triage actions', () => {
  assert.ok(parsed.suggestedActions.some((item) => item.includes('Reproduce')));
  assert.ok(parsed.suggestedActions.some((item) => item.includes('release checklist')));
});
