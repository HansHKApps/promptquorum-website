# PenguinHarness (read for /power-local-llm/penguinharness-review)

## 1. Not said up front
- No model credentials are built in; you add a provider key or a server | https://penguin.ooo/docs/quickstart | read 2027-01-01
- Menu languages are English and Chinese | https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/docs/content/settings.en.md | read 2027-01-01
## 2. Known problems
- Pre-1.0; only the latest release is supported | https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md | read 2027-01-01
## 3. Reasons for care
- We found no privacy policy or terms page (/privacy and /terms return 404) | https://penguin.ooo | read 2027-01-01
- Agents can drive a browser and desktop apps; sandbox needs a backend | https://penguin.ooo/docs/settings | read 2027-01-01
- The update check contacts GitHub or a mirror; PENGUIN_UPDATE_CHECK=off disables it | https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts | read 2027-01-01
## 4. Alternatives (and when each is better)
- Goose, OpenClaw, OpenWork, OpenHuman | PromptQuorum directory records
## 5. What our page adds
- Local-model setup, data flow and the missing privacy policy.
