# Contributing to SST QA

Keep one entry point at `plugins/common/sst-qa/skills/qa/SKILL.md`. Add new procedures to workflows, reusable techniques to references and output formats to templates. Link to each file from its caller. Keep examples free of real customer data.

Bump both plugin manifests to the same semantic version. The existing pre-commit hook can bump the patch relative to origin/develop when enabled with `git config core.hooksPath .githooks`. Update both marketplaces for catalog changes. Raise the Claude marketplace major version for removals.

Run `node tests/validate.mjs`, then `claude plugin validate .` and `claude plugin validate plugins/common/sst-qa` where available. Install locally using the README. Run the scenarios in [smoke tests](tests/smoke.md) and report any untested clients. Open a PR to develop.
