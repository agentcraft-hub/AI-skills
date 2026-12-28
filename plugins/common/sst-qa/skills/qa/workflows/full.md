# Run a QA cycle

During stage 3 use the [browser step](browser.md) for unresolved visible outcomes on either track. Share its observations across tracks without double counting. Reassess remaining gaps before stage 5.

Create or resume [the run record](../templates/run.md). Match feature, revision, environment and requirements before reusing results. Mark affected evidence stale after changes and rerun affected cases. Keep past run IDs. Resume at the first incomplete stage.

Read the linked workflows one stage at a time. Update the record after each stage with links to artifacts, completed IDs, blockers and the next action.

1. [Design](design.md). Gate: every in-scope rule has an ID and observable outcome or an explicit question. Continue independent work when one rule is unclear.
2. [Manual](manual.md). Produce a single scenario set and a coverage map. Gate: every critical rule has a positive case and a meaningful failure or boundary case, or a documented gap.
3. Split that set by feasibility. Keep human judgment and exploratory work on the manual track. Run available checks within scope. Hand off human-only cases with fixtures and exact checks. Route deterministic repeatable IDs to [Automation](automation.md). Keep both results when a case runs on both tracks.
4. For mismatches follow [Defects](defects.md). A broken environment blocks a test and does not prove a product defect. Preserve the first failure on retry.
5. [Release](release.md). Reconcile every planned case with the run record. Give a provisional recommendation if evidence is incomplete. Stop before deploying or merging.
