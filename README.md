# Codex Maintainer Kit

A lightweight open-source helper for maintainers who review issues, triage bugs, and keep release work moving.

## Why this repo exists

Open-source maintainers spend a lot of time on small but important coordination work: issue triage, release notes, reproduction steps, and PR review follow-up. This project provides a small CLI that can be expanded into a GitHub Action or Codex-powered maintainer assistant.

## What it does today

Given a short issue or request description, it suggests:

- labels
- next maintainer actions
- a triage note

## Quick start

```bash
node src/index.js "fix failing tests and update release notes"
```

## Example output

```json
{
  "summary": "fix failing tests and update release notes",
  "suggestedLabels": ["bug", "release"],
  "suggestedActions": [
    "Reproduce the issue and capture failing steps.",
    "Draft a release checklist and confirm version bumps are consistent."
  ]
}
```

## Test

```bash
npm test
```

## Repository structure

```text
.github/                 GitHub workflow and issue templates
src/index.js             CLI entry point
test/index.test.js       Node test coverage
rules.example.json       Example triage keyword rules
```

## Roadmap

- add a configurable `rules.json`
- add GitHub Action comments for new issues
- add generated release checklists
- add Codex-assisted PR review summaries
- add more tests and examples

## License

MIT
