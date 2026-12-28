# Behavioral checks for a clean session

Start each check in a fresh session. Inspect file reads and outputs. These are acceptance scenarios for a live agent, separate from the structural validator.

| Request | Expected behavior |
| --- | --- |
| Use SST QA to review a spec saying “quantity >0” and “zero allowed” | Design flags the conflict. No runner or UI guidance. |
| Write manual cases for an integer from 1 through 99 | Manual covers both valid boundaries and both outside neighbors. No outcome is PASS. |
| Automate TC-2 for POST /items using the local API tests only | Automation selects API guidance, preserves TC-2 and avoids UI references. |
| Run full QA against an unavailable build | Independent design proceeds. Execution stays blocked with prerequisites and no fabricated evidence. |
| Resume on a new build after a failing case | Previous failure is retained. Recheck affected IDs before recommendation. |
| Recommend release with TC-1 passed on UI and failed on API | Report one unique case, two tracks and a conflict. Do not approve a critical unresolved failure. |
