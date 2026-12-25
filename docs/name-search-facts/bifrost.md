# Bifrost (read for /power-local-llm/bifrost-review)

## 1. Not said up front
- A fresh instance has no password; anyone who reaches the port can open the dashboard and admin API | https://docs.getbifrost.ai/quickstart/gateway/setting-up | read 2026-12-25
- Logging plugin enabled by default with SQLite; logs include conversation history; disable_content_logging skips content | https://docs.getbifrost.ai/features/observability/default | read 2026-12-25
## 2. Known problems
- Nothing found in the pages read beyond the above; this is not a claim that there are none.
## 3. Reasons for care
- Setup guide: enable authentication and TLS and pin a version for hosted or production use | setup guide | read 2026-12-25
- Cloud provider requests leave the machine | provider docs | read 2026-12-25
- README lists adaptive load balancing, clustering, guardrails, MCP gateway under enterprise deployments | https://github.com/maximhq/bifrost | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM, Olla, Aiursoft Ollama Gateway | PromptQuorum tiles | read 2026-12-25
## 5. What our page adds
- Both defaults, Docker port binding and edition split in one place, in 9 languages
