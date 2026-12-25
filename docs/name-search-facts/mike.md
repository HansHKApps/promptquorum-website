# Mike (read for /power-local-llm/mike-review)

## 1. Not said up front
- The hosted app is a demo; users are told not to upload confidential or personal material | https://mikeoss.com/terms | read 2026-12-25
- Self-hosting goes through Docker Compose and a terminal | https://github.com/open-legal-products/mike | read 2026-12-25
- Scrubbed error reports go to the project's Sentry by default; SENTRY_DISABLED=true opts out | https://github.com/open-legal-products/mike | read 2026-12-25
## 2. Known problems
- Release 2.3.0 (2026-12-23) fixes nine security issues affecting 2.2.0 and earlier | https://github.com/open-legal-products/mike/releases/tag/v2.3.0 | read 2026-12-25
- Maker's incident report: attack on the hosted demo on 2026-12-13 copied saved API keys; self-hosted deployments not affected by this attack | https://mikeoss.com/articles/incident-report-13-december-2026 | read 2026-12-25
- LICENSE and README say MIT; the product page says AGPL-3.0 | https://mikeoss.com/product | read 2026-12-25
## 3. Reasons for care
- Cloud providers and connectors configured by the user receive the data sent to them | https://mikeoss.com/privacy | read 2026-12-25
- Bundled credentials and infrastructure are for local development only | https://github.com/open-legal-products/mike | read 2026-12-25
## 4. Alternatives (and when each is better)
- Stella (self-hostable legal workspace), doc.haus (vendor-arranged), AnythingLLM (general document chat with desktop installer) | PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Security state, local-model path, open points (hardware, quality, licence wording) in one place
