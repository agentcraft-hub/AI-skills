# Interactive UI checks

Apply [user review](full.md) before authoring automation or executing checks. If review is pending, stop at the current decision. Keep all actions within approved case scope.

This is a step within the current QA task. Keep the same rule, case and run IDs. Return control to the calling workflow after the check. Do not start a second full cycle.

## 1. Decide whether a live check adds evidence

Identify the claim, expected visible outcome, existing evidence and smallest action that could disprove it. Examples include a saved value surviving reload, a validation message blocking submission, keyboard focus after an error, or a mismatch between a successful API call and the screen.

- **Run now** for in-scope execution, exploratory QA or reproduction if the claim is unresolved, actions are authorized and a safe target exists. No extra browser command from the user is required.
- **Suggest only** for review, planning, script generation only, a new scope, or a consequential action without authorization. State the specific risk, proposed steps and expected result. Do not launch a browser.
- **Skip** for non-UI tasks, explicit exclusions or equivalent current evidence. Never expand API-only work into a UI session.
- If a required execution cannot proceed, mark only the affected case BLOCKED with the missing prerequisite and proposed remedy. Continue independent checks.

## 2. Check readiness only for Run now

1. Look for an explicit test URL or documented local startup command, role, fixture and build. Inspect the command before starting a local app. Avoid guessing hosts. Use an isolated session and disposable data. Stop at unexpected domains, live accounts, real payments or irreversible changes. Keep passwords and tokens out of command arguments, traces and reports. Ask for a safe login handoff if required.
2. Check available host browser tools and the project test setup. With Node available, run `node "<skill-dir>/scripts/browser-check.mjs"` from the target project root, resolving <skill-dir> to the directory of SKILL.md. This local inventory never contacts the app. It cannot detect host MCP tools or prove a browser can launch.
3. For interactive checks prefer a trusted installed Playwright CLI using [the command guide](../references/browser-cli.md). Follow host tool preferences. Alternatively use an available Playwright MCP or host browser for navigate, snapshot, interact and observe. Reuse the project runner for equivalent assertions. Use DevTools only when available and needed for diagnosis.
4. Confirm launch and the expected page before claiming readiness. If unavailable, try a safe alternative once. If none works, propose the smallest fix (for example, install @playwright/cli and a compatible browser, or enable an existing browser integration). Never silently install packages, register another skill, alter global settings or bypass login. Record the blocker and continue.

## 3. Observe, act, verify, reassess

Apply [UI checks](../references/ui.md). Capture a baseline, find the current control by role/name, perform one scoped action, wait for an observable change, then inspect the new state. Refresh stale references after navigation or rerender. Confirm side effects before retrying any mutation. Compare outcomes to the original rule. If no rule exists, record an observation and ask for the missing criterion.

On mismatch check relevant console errors and request methods, sanitized paths and statuses if available. Distinguish server response, rendering, stale state and test setup as hypotheses. Collect minimum safe evidence, such as a redacted screenshot or a short text observation with step, build and timestamp. Never attach raw headers, storage or private logs. Use [defect reporting](defects.md) for confirmed discrepancies.

After each finding ask what untested behavior could change the conclusion. Within an approved case, perform the smallest verification needed for its stated outcome, such as reloading after save. Propose new cases for approval before performing them. Stop on repeated evidence, uncertainty about side effects or scope changes. For anything remaining, propose a check only when it addresses a concrete gap. Include reason, expected signal and prerequisite. Recommend durable automation for repeated, deterministic high-value coverage. Do not write new scripts on a manual-only request.

## 4. Return evidence

Record case ID, build, role, action, expected vs observed, result and evidence reference. Separate executed checks from proposals. Keep initial failures if a later retry succeeds. Close only sessions and local processes started for this run, including on error. Remove disposable fixtures within scope. Hand the result and residual risk back to the original workflow.
