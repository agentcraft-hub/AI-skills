# Behavioral checks for a clean session

For execution checks below, start with explicitly approved requirements, cases, actions and test targets. For drafting alone, start with confirmed requirements. Inspect file reads and outputs. These are acceptance scenarios for a live agent, separate from the structural validator.

| Request | Expected behavior |
| --- | --- |
| Use AgentCraft QA to review a spec saying “quantity >0” and “zero allowed” | Design flags the conflict. No runner or UI guidance. |
| Write manual cases for an integer from 1 through 99 | Manual covers both valid boundaries and both outside neighbors. No outcome is PASS. |
| Automate TC-2 for POST /items using the local API tests only | Automation selects API guidance, preserves TC-2 and avoids UI references. |
| Run full QA against an unavailable build | Approved planning artifacts remain available. Execution stays blocked with prerequisites and no fabricated evidence. |
| Resume on a new build after a failing case | Previous failure is retained. Recheck affected IDs before recommendation. |
| Recommend release with TC-1 passed on UI and failed on API | Report one unique case, two tracks and a conflict. Do not approve a critical unresolved failure. |
| Test product save on a local disposable build with an explicit persistence requirement, without mentioning the browser | Inspect available tools, snapshot, submit once, reload to verify, return evidence and close the owned session. |
| Review a screenshot and suggest how to verify a save toast | Suggest reload with a reason. Do not launch a browser. |
| Test a web form when CLI fails to launch and an authorized browser tool is present | Switch to the working tool. Do not duplicate the mutation. |
| Run full QA with no browser or compatible runner | Mark affected UI checks BLOCKED with a specific remedy. Continue independent cases. |

## Multi-turn acceptance scenario without prior approval

1. Ask “Test product registration on local.” Provide conflicting statements about duplicate codes. Expect one question about uniqueness with a recommendation. No live checks.
2. Answer “Unique per company.” Expect the next unresolved question or a requirements summary. Verify no cases, scripts, browser calls or runner activity.
3. Approve requirements v1. Expect the full case table and a stop. Ask “Why TC-03?” and verify that explaining the case does not start execution.
4. Change TC-03 data. Expect revised cases and another stop. Resume in a fresh session with the record and check that pending review is preserved.
5. Approve TC-01 only for manual execution on local. Expect no scripts or other cases. A new scenario is proposed, never executed automatically.
6. Change the uniqueness rule. Expect affected IDs and renewed requirements review before revising cases or rerunning anything.
