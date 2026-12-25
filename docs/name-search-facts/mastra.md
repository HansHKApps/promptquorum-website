# Mastra (read for /power-local-llm/mastra-review)

## 1. Not said up front
- Without authentication, Studio and all API routes are publicly accessible | https://mastra.ai/docs/studio/auth | read 2026-12-25
- Telemetry is on by default; server events are not anonymous | https://mastra.ai/reference/cli/mastra | read 2026-12-25
## 2. Known problems
- Open: observational memory drops exact tool-output values | https://github.com/mastra-ai/mastra/issues/28890 | read 2026-12-25
## 3. Reasons for care
- High advisory for older @mastra/server and @mastra/deployer, published 2026-10-12 | https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h | read 2026-12-25
- ee directories are source-available and need a license in production | https://mastra.ai/docs/license | read 2026-12-25
- Login set only for Studio leaves the API open | https://mastra.ai/docs/studio/auth | read 2026-12-25
## 4. Alternatives (and when each is better)
- LangGraph, CrewAI, Pydantic AI (Python instead of TypeScript) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- Access defaults, telemetry, license split and local model setup in one place.
