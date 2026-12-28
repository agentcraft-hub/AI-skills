# Regression and release

Apply [user review](full.md) before authoring automation or executing checks. If review is pending, stop at the current decision. Keep all actions within approved case scope.

For authorized regression execution, use the [browser step](browser.md) for missing critical UI evidence. For reporting only, identify the gap and propose the smallest verification without running it.

Map changed rules, interfaces and shared dependencies to affected roles and case IDs. Select direct paths, failure paths, neighboring consumers and a smoke check for critical journeys. Explain exclusions. For selection only, return the ordered subset. For execution use [Manual](manual.md) or [Automation](automation.md) as needed.

Summarize [run evidence](../templates/run.md) for the target revision. Count unique cases for coverage and show track results separately. Keep the latest result per case and track, flag contradictory results and earlier flakes. Account for all planned cases including skipped, blocked and missing evidence. Never carry a previous build's pass into this run.

Apply the project's release criteria. If none exist, recommend HOLD for unresolved critical failures or unverified critical paths, otherwise propose a decision with explicit residual risks. Include blockers, defect links, checks needed to change the decision and who must accept any remaining risk. A recommendation never authorizes deployment.
