# SST QA

[Tiếng Việt](README.vi.md) · [Contributing](CONTRIBUTING.md)

The SST AI Skills marketplace ships one plugin, **sst-qa**, with one entry point, **qa**. Ask in your own language. The agent reads the workflow for the request, then opens only the relevant test guidance and templates. No external service, hook or test runner is bundled with the plugin.

## Try this checkout

From the repository root, choose your client. For Claude Code, run these commands inside an interactive session.

```text
/plugin marketplace add ./
/plugin install sst-qa@sst-ai-skills
/reload-plugins
```

For Codex CLI, use a version with plugin support and start a new session after installation.

```sh
codex plugin marketplace add .
codex plugin add sst-qa@sst-ai-skills
codex plugin list
```

After merge, use `sst-ai-lab/sst-ai-skills` instead of the local path to install from GitHub. Choose one installation method.

## Ask for a result

- “Use SST QA to review this BD and list ambiguous acceptance criteria.” Expect source references and questions.
- “Write manual cases for quantity 1–99 inclusive.” Expect boundary cases for 0, 1, 99 and 100 with stable IDs.
- “Automate TC-001 in the existing API suite and run it locally.” Expect a test, actual command and evidence, or a blocker.
- “Run full QA for item creation on the test build.” Expect a shared case set, manual and automation results, defects and a release assessment.

Execution needs the relevant application, credentials and project test dependencies. Full cycles can resume from a local `.qa/<feature>/` record. Keep sensitive evidence out of version control.

## Migration to marketplace 3

This breaking change retires all 13 former plugins. SST QA covers testing. It does not provide the old scaffolding, framework guides or review commands. In consuming repositories, remove retired entries ending in `@sst-ai-skills` from Claude's enabledPlugins and enable `sst-qa@sst-ai-skills` where appropriate. Check scripts that hardcode plugin paths. No consumer repository is changed here. Keep a checkout of the previous revision if those workflows are still required.

## Automatic browser checks in 1.1

“Test the save flow on our local test build” is enough. During execution, QA checks whether the screen can resolve a coverage gap, looks for existing tools, interacts with the app and returns evidence to the original case. After a success toast it may check persistence by reloading. It suggests follow-ups when a gap needs new permissions or higher-risk actions. A planning request never opens the browser.

The plugin bundles a read-only Node inventory script. Use a trusted Playwright CLI with a compatible browser, a host browser tool such as Playwright MCP, or an existing project runner. Nothing is silently installed. Missing tools block only the affected checks. See [browser workflow](plugins/common/sst-qa/skills/qa/workflows/browser.md).
