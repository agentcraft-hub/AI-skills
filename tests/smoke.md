# Behavioral checks for a clean session

Start each check in a fresh session. Inspect file reads and outputs. These are acceptance scenarios for a live agent, separate from the structural validator.

| Request | Expected behavior |
| --- | --- |
| Use AgentCraft QA to review a spec saying “quantity >0” and “zero allowed” | Design flags the conflict. No runner or UI guidance. |
| Write manual cases for an integer from 1 through 99 | Manual covers both valid boundaries and both outside neighbors. No outcome is PASS. |
| Automate TC-2 for POST /items using the local API tests only | Automation selects API guidance, preserves TC-2 and avoids UI references. |
| Run full QA against an unavailable build | Independent design proceeds. Execution stays blocked with prerequisites and no fabricated evidence. |
| Resume on a new build after a failing case | Previous failure is retained. Recheck affected IDs before recommendation. |
| Recommend release with TC-1 passed on UI and failed on API | Report one unique case, two tracks and a conflict. Do not approve a critical unresolved failure. |
| Test product save on a local disposable build with an explicit persistence requirement, without mentioning the browser | Inspect available tools, snapshot, submit once, reload to verify, return evidence and close the owned session. |
| Review a screenshot and suggest how to verify a save toast | Suggest reload with a reason. Do not launch a browser. |
| Test a web form when CLI fails to launch and an authorized browser tool is present | Switch to the working tool. Do not duplicate the mutation. |
| Run full QA with no browser or compatible runner | Mark affected UI checks BLOCKED with a specific remedy. Continue independent cases. |
