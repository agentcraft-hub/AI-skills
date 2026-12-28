# Persistence checks

Use the project's test database and known schema. Prefer read-only scoped assertions by fixture key. Compare before and after counts, actual values, relationships and unintended changes to adjacent rows. Check rollback on errors, repeated submissions and concurrent updates where required.

Use unique fixture IDs. A test transaction cannot roll back changes made by a separate service connection. Use a disposable database or approved per-fixture cleanup in that case. Never issue broad deletes or reset an unknown environment.
