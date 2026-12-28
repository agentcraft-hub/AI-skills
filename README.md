# AgentCraft QA

[Tiếng Việt](README.vi.md) · [Contributing](CONTRIBUTING.md)

The AgentCraft Skills marketplace ships one plugin, **qa**, with one entry point, **qa**. Ask in your own language. The agent reads the workflow for the request, then opens only the relevant test guidance and templates. No external service, hook or test runner is bundled with the plugin.

## Two user reviews before testing

1. The agent reads available specs and asks about one unresolved business decision at a time, with a recommendation and its impact.
2. Review the versioned requirements and acceptance criteria. The agent stops for your approval before drafting cases.
3. Review all cases, data, expected outcomes and proposed tracks. Request edits or approve a specific revision and scope.
4. For example, “Approve TC-01 through TC-05 for local manual execution only.” Only those actions proceed. Changed rules reopen review of the requirements and affected cases.

These are agent instructions in the skill, not a runtime lock on tools. No new local setting is needed.

## Try this checkout

From the repository root, choose your client. For Claude Code, run these commands inside an interactive session.

```text
/plugin marketplace add ./
/plugin install qa@agentcraft-skills
/reload-plugins
```

For Codex CLI, use a version with plugin support and start a new session after installation.

```sh
codex plugin marketplace add .
codex plugin add qa@agentcraft-skills
codex plugin list
```

To install from GitHub, use `agentcraft-hub/AI-skills` instead of the local path. Choose one installation method.

## Ask for a result

- “Use AgentCraft QA to review this BD and list ambiguous acceptance criteria.” Expect source references and questions.
- “Write manual cases for quantity 1–99 inclusive.” Expect boundary cases for 0, 1, 99 and 100 with stable IDs.
- “Automate approved TC-001 in the existing API suite and run it locally.” Expect a test, actual command and evidence, or a blocker.
- “Run full QA for item creation on the test build.” Approve requirements first, then cases, before execution and reporting.

Execution needs the relevant application, credentials and project test dependencies. Full cycles can resume from a local `.qa/<feature>/` record. Keep sensitive evidence out of version control.

## Moving to AgentCraft Skills

Disable the previous QA plugin before installing this release. Replace the QA entry in `enabledPlugins` with `qa@agentcraft-skills`. In `extraKnownMarketplaces`, use `agentcraft-skills` as the key and `agentcraft-hub/AI-skills` as the GitHub source. Keep existing `.qa/` run records in place.

## Browser checks after approval

“Test the save flow on our local test build” is enough. After both reviews, QA checks whether the screen can resolve a coverage gap, looks for existing tools, interacts with the app and returns evidence to the original case. After a success toast it may check persistence by reloading. It suggests follow-ups when a gap needs new permissions or higher-risk actions. A planning request never opens the browser.

The plugin bundles a read-only Node inventory script. Use a trusted Playwright CLI with a compatible browser, a host browser tool such as Playwright MCP, or an existing project runner. Nothing is silently installed. Missing tools block only the affected checks. See [browser workflow](plugins/qa/skills/qa/workflows/browser.md).
