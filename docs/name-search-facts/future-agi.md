# Future AGI (read for /power-local-llm/future-agi-review)

## 1. Not said up front
- Self-hosted installs send deployment telemetry by default, with owner/admin/staff emails and domains | https://github.com/future-agi/future-agi#telemetry | read 2026-12-25
- Error Feed, Insights, Instant eval, Turing/Protect models, Epoch need an Enterprise key when self-hosted; Falcon AI an Enterprise plan | https://github.com/future-agi/future-agi#open-source-and-your-data | read 2026-12-25
## 2. Known problems
- README and INSTALLATION.md differ on whether an opted-out install still sends one registration | https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md | read 2026-12-25
- No supported move of Standalone data to Distributed/Helm | same INSTALLATION.md | read 2026-12-25
## 3. Reasons for care
- Without bin/install, default passwords published in the repo apply; ClickHouse has none; ports 8000/8090 on all interfaces | INSTALLATION.md | read 2026-12-25
- Private provider URLs refused until AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true | INSTALLATION.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Langfuse, Arize Phoenix, Opik, Helicone: narrower tracing/logging setups (see their reviews on this site)
## 5. What our page adds
- Telemetry, secrets, licence split and local-model flag in one place, next to alternatives
