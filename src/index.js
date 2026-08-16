#!/usr/bin/env node

const input = process.argv.slice(2).join(' ').trim();
const text = input || await readStdin();
const normalized = text.toLowerCase();

const labels = [];
const actions = [];

function addLabel(label) {
  if (!labels.includes(label)) labels.push(label);
}

function addAction(action) {
  if (!actions.includes(action)) actions.push(action);
}

if (!text) {
  console.log(JSON.stringify({ error: 'No input provided' }, null, 2));
  process.exit(1);
}

if (/(bug|crash|failing|broken|error|regression)/.test(normalized)) {
  addLabel('bug');
  addAction('Reproduce the issue and capture failing steps.');
}
if (/(docs?|readme|typo|spelling|wording)/.test(normalized)) {
  addLabel('documentation');
  addAction('Update documentation and verify examples still render correctly.');
}
if (/(release|publish|version|changelog)/.test(normalized)) {
  addLabel('release');
  addAction('Draft a release checklist and confirm version bumps are consistent.');
}
if (/(security|vulnerability|cve|auth|secret)/.test(normalized)) {
  addLabel('security');
  addAction('Escalate for security review before merging.');
}
if (/(feature|enhancement|new|support)/.test(normalized)) {
  addLabel('enhancement');
  addAction('Clarify acceptance criteria and expected behavior.');
}
if (labels.length === 0) {
  addLabel('triage');
  addAction('Ask for more context and reproduction steps.');
}

const output = {
  summary: text,
  suggestedLabels: labels,
  suggestedActions: actions,
  note: 'This is a lightweight maintainer helper. Expand with project-specific rules as the repo matures.'
};

console.log(JSON.stringify(output, null, 2));

async function readStdin() {
  return await new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => (data += chunk));
    process.stdin.on('end', () => resolve(data.trim()));
    if (process.stdin.isTTY) resolve('');
  });
}
