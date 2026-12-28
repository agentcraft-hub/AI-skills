# Choosing representative inputs

- Partition inputs by business behavior. Choose a typical member of each valid and invalid class. For inclusive integer range [a,b], try a−1, a, a+1, b−1, b, b+1 and remove duplicates. Use the actual increment for decimals or dates.
- Make a decision table for interacting rules. Include a denied role and the absence of side effects. For stateful features test legal, illegal, repeated and interrupted transitions.
- Check duplicate submissions and retries where state changes. Compare both response and persistent effects. Record cleanup and isolate concurrent tests.
- Prefer explicit critical combinations. Use pairwise sampling for lower-risk combinations and disclose omitted combinations. Avoid duplicate cases that differ only in wording.
