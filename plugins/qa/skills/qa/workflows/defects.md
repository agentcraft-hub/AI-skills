# Diagnose, report and retest

Apply [user review](full.md) before authoring automation or executing checks. If review is pending, stop at the current decision. Keep all actions within approved case scope.

For an authorized web reproduction or retest, use the [browser step](browser.md) to isolate the failing action. If invoked from an active browser check, reuse that evidence without reopening the workflow.

Preserve the original observation and reproduction data. Compare against an explicit requirement. Reduce to the shortest repeatable sequence while changing one variable at a time. Separate product mismatch, flaky test, test data, environment failure and specification ambiguity. Record frequency as reproductions / attempts.

Draft locally using [the defect form](../templates/defect.md). Distinguish impact from fix urgency. Keep suspected causes separate from verified causes. If reproduction is unavailable, state what evidence is missing.

For retest, use the same case and comparable data on the new build. Preserve original evidence. Repeat nearby negative and boundary cases. Record any remaining intermittent failures. Do not close external issues without authorization.
