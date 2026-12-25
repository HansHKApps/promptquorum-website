# Hermes Router (read for /power-local-llm/hermes-router-review)

## 1. Not said up front
- First registered user becomes the administrator; the walkthrough credits the account via wallet adjustment or gift code before the first call; every inference call checks the balance | https://hermesrouter.org/guide/quickstart.html | read 2026-12-25
- The database is never created automatically: run `hermes-router migrate` once | https://hermesrouter.org/guide/install.html | read 2026-12-25
## 2. Known problems
- One instance only (SQLite single writer); no import of existing API keys; no second-admin flow; no per-key quota, model list or expiry; version 0.0.4 called pre-1.0 | https://hermesrouter.org/reference/faq.html | read 2026-12-25
## 3. Reasons for care
- Not a subscription pooler: all 22 bundled driver manifests declare API-key or anonymous credentials; docs say no bundled driver implements an upstream OAuth flow; OAuth-only accounts cannot be imported | https://hermesrouter.org/migrate/sub2api.html and https://hermesrouter.org/reference/drivers.html | read 2026-12-25
- Site describes operators sharing one AI account with a team or community (wallets, top-ups, gift codes): check each provider's terms | https://hermesrouter.org | read 2026-12-25
- No telemetry per FAQ; one fixed GitHub API request for the console badge | https://hermesrouter.org/reference/faq.html | read 2026-12-25
- Licence AGPL-3.0-only | https://github.com/lioisme/hermes-router (LICENSE) | read 2026-12-25
- Name notice: not affiliated with Hermes Agent | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM (cost tracking), Bifrost (cloud and local behind one API), New API (migration page exists) | our reviews | read 2026-12-25
## 5. What our page adds
- First-account rule, wallet step, one-instance limit and name clash in one place. HQ: no country on website, legal page or repo; no flag.
