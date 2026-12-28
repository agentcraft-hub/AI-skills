# Manual and exploratory testing

Apply [user review](full.md) before authoring automation or executing checks. If review is pending, stop at the current decision. Keep all actions within approved case scope.

For an in-scope web execution or exploratory session, use the [browser step](browser.md) to perform the actions directly. A case-writing request alone never triggers execution.

Start with supplied cases when available. Otherwise apply [test design](../references/design.md) and use [case rows](../templates/cases.md). Use deterministic fixtures and one independently verifiable goal per case. Call out missing expected results rather than guessing.

For execution, verify build, environment, role and fixture state. Perform each action using available authorized tools, compare expected and observed results and record evidence for each case. Reset disposable state between cases. If a human must inspect something, provide a runnable handoff and leave the case NOT_RUN or BLOCKED as appropriate.

For exploratory work, define a charter, risk, time budget and stop condition. Record actions, observations and open questions. Turn reproducible surprises into [defects](defects.md) and propose stable regression cases. Check that each high-risk requirement is covered or explicitly listed as a gap.
