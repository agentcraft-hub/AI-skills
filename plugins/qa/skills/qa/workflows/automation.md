# Automate or run tests

Apply [user review](full.md) before authoring automation or executing checks. If review is pending, stop at the current decision. Keep all actions within approved case scope.

If a live UI assertion needs locator discovery or a failing test needs interactive diagnosis, use the [browser step](browser.md) within execution scope. A manual observation cannot turn a failed automated run into a pass.

1. Determine whether the request is design, authoring, execution or a combination. Inspect the existing runner, lockfile, scripts, test conventions and local setup instructions. Reuse them regardless of application language. Do not install a new framework without a need. If none exists, propose a compatible runner and disclose dependencies.
2. Start from existing case IDs. If missing, derive the smallest set of verifiable cases using [test design](../references/design.md). Automate stable high-impact flows first. Select only applicable guidance: [UI](../references/ui.md), [API](../references/api.md), [database](../references/data.md). For unit tests exercise public behavior with controlled inputs. For integration checks identify the real boundary and keep unrelated dependencies deterministic.
3. If authoring, add tests following project conventions. Include the case ID in names or metadata. Use arrange, act, assert, cleanup. Ensure each assertion would fail for a plausible bug. Keep fixtures independent and avoid changes to product code.
4. For authorized runs, inspect the command and target first. Start with the smallest relevant subset and expand to impacted tests. Record working directory, sanitized command, revision, exit code, discovered, executed, skipped and failed counts, plus report path. Verify that intended IDs ran. Distinguish no matches, missing infrastructure and assertion failures.
5. Investigate mismatches with [defects](defects.md). Never loosen assertions to reach green. Report generated paths, unexecuted cases and prerequisites. For design-only requests stop before editing or running anything.
