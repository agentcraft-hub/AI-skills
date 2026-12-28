# Browser and UI checks

Prefer accessible role and name or stable test IDs from the real DOM. Scope duplicate labels to a specific form or row. Avoid positional selectors and fixed sleeps. Use the existing runner's observable waits.

Verify initial, loading, populated, empty, validation, error and recovery states as applicable. Check keyboard focus and scrolling for critical actions. After saving, reload and verify persistence when required. Use isolated accounts and browser contexts for role changes. Redact traces and screenshots. If the app is unavailable, label unverified locators and do not claim a successful run.
