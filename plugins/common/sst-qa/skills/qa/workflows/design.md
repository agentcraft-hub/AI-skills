# Review and plan

1. Read the task, acceptance criteria, relevant BD/DD sections and existing tests. Record source locations and version. List actors, permissions, preconditions, state transitions, observable effects and error behavior. Flag conflicting sources with both references.
2. Assign R-IDs to atomic rules. Highlight missing limits, units, time zones, duplicates, partial failures, concurrent actions and recovery where relevant. Ask targeted questions alongside their effect on testability.
3. Rank risks by impact and likelihood. Prioritize unauthorized access, data loss and blocked core paths. Explain priorities using the actual feature. Choose the least expensive layer able to observe each risk.
4. For a plan, specify scope and exclusions, build, fixtures, roles, dependencies, entry checks, exit criteria and residual risks. For cases apply [test design](../references/design.md). Link R-ID → case IDs → execution layer. For a review alone return findings with source, impact and proposed clarification.
