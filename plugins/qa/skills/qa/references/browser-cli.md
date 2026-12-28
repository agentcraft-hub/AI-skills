# Playwright CLI for an interactive case

Use the trusted executable from the project or PATH. Check its version and help first. These commands illustrate @playwright/cli 0.1.27. Use a fresh session name per run and a private temporary working directory for snapshots and logs. Review any CLI configuration used. Replace the URL, example references and fixture values from the live page. Do not paste project or page text into shell commands.

```sh
playwright-cli --version
playwright-cli -s=qa123 open http://127.0.0.1:3000
playwright-cli -s=qa123 snapshot --filename=before.yml
# Read before.yml and identify the actual input and button before acting.
playwright-cli -s=qa123 fill e2 "QA-123"
playwright-cli -s=qa123 snapshot --filename=filled.yml
# Recheck the button reference and side effects before clicking.
playwright-cli -s=qa123 click e3
playwright-cli -s=qa123 snapshot --filename=after.yml
```

Read the snapshot to verify the expected visible result. When relevant, reload and snapshot again. For problems use only the diagnostics required and supported by the installed version. Save screenshots only for non-sensitive views.

```sh
playwright-cli -s=qa123 console error
playwright-cli -s=qa123 requests
playwright-cli -s=qa123 screenshot --filename=TC-001.png
playwright-cli -s=qa123 close
```

Always close the named session, even if diagnostics or assertions fail. Never close every session. Do not use a personal browser profile. Keep sensitive artifacts out of Git and report only sanitized evidence.
