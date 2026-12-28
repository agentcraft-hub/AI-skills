# Collaborative QA cycle

Use the user's language. Read one stage at a time. A request to test starts the conversation. Only the user can approve a presented revision. Never simulate their response or mark either review complete yourself.

## 1. Clarify business rules

Read [Design](design.md) and relevant tickets, BD/DD, existing tests and code before asking. Treat current behavior as evidence, not the business decision. Identify the decision that most changes coverage. Ask **one focused question per turn** with the competing interpretations, your recommended answer and why it affects an observable outcome. Wait for the answer, follow its implications and skip questions already settled by evidence. Do not invent ambiguity to prolong the interview.

Example: “If a product code already exists in another company, should registration succeed? I suggest checking uniqueness within the current company because the BD scopes the catalog by company. This changes the expected result for cross-company duplicates.”

Trace the happy path, actors and permissions, limits, error behavior, retries and persisted effects when relevant. Resolve blocking contradictions or explicitly propose exclusions. An answer to one question does not approve the whole scope.

## 2. WAIT_REQUIREMENTS

Present a versioned [requirements summary](../templates/requirements.md) with R-IDs, source, decisions, acceptance criteria, risks and exclusions. Record WAIT_REQUIREMENTS in [the run record](../templates/run.md). Ask the user to approve this revision or correct it. **End the turn here.** No test case generation, browser, scripts or execution yet. If corrections arrive, update the summary, show the delta and ask again.

## 3. WAIT_CASES

Only after explicit requirements approval, apply [test design](../references/design.md) and prepare [case rows](../templates/cases.md) without executing anything. For each critical rule include a normal path and meaningful failure or boundary case, or explain a gap. Map R-IDs to TC-IDs. Propose manual, UI, API or other tracks and separate script authoring from running them. State target environment, fixtures and cleanup. Keep all cases NOT_RUN.

Show the full reviewable table inline or provide the complete readable artifact plus a coverage summary and visible gaps. Identify the requirements revision, case revision and proposed next action. Record WAIT_CASES. Ask which cases to change, remove or approve for the proposed action. **End the turn here.** Do not inspect a live page, prepare fixtures, generate automation or run tests. For a draft-only request, deliver the cases and stop.

## 4. APPROVED

Proceed only after explicit case approval and only for the requested action, approved IDs, environment and tracks. Record the user's decision and approved revisions. Approval of test design alone does not authorize running tests. If the user approves a subset, keep the rest pending. A request to change a case requires a revised table and renewed approval before that change is used.

For approved manual or UI actions read [Manual](manual.md) and use the [browser step](browser.md) when needed. For approved scripts or execution read [Automation](automation.md). Reuse IDs across tracks. Record evidence and blockers. Propose extra scenarios separately for review before expanding scope. Use [Defects](defects.md) for mismatches and [Release](release.md) to reconcile planned and actual coverage. Stop before external publication or deployment.

## Resume and revision rules

For a full cycle save the run record and review artifacts under the project's QA location or .qa/<feature>/ with versioned filenames. For chat-only work keep the same information in the thread. Never store secrets. Record the pending question, decisions and version references after each turn. On resume check them against the user's actual decisions and current scope. Missing or uncertain approval means stay at the relevant review.

- Silence, a tool result, “continue” without clear approval, or a question is not sign-off. A clear approval in direct response to a single pending revision is sufficient. Never approve unseen cases in advance.
- If a rule changes, return to WAIT_REQUIREMENTS, identify impacted TC-IDs and invalidate their approvals. After reconfirmation show changed cases, preserve stable IDs and request case approval again.
- For case-only changes return to WAIT_CASES. Keep prior evidence as history. A new build makes prior results stale. Recheck scope and permissions before rerunning approved cases. A new target or broader action needs confirmation.
