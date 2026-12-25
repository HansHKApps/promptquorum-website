# MCPHub (read for /power-local-llm/mcphub-review)

## 1. Not said up front
- Smart Routing needs PostgreSQL + pgvector and an embedding service (default OpenAI text-embedding-3-small) | https://docs.mcphub.app/features/smart-routing | read 2026-12-25
- OPENAI_API_BASE_URL can point to another OpenAI-compatible endpoint (LocalAI named) | https://docs.mcphub.app/configuration/environment-variables | read 2026-12-25

## 2. Known problems
- Many security advisories 2026-08 to 2026-12, several high; newest fixed in 1.3.2 | https://github.com/samanhappy/mcphub/security/advisories | read 2026-12-25

## 3. Reasons for care
- Listens on all interfaces unless MCPHUB_HOST is set | https://github.com/samanhappy/mcphub/blob/main/.env.example | read 2026-12-25
- Update checks reaching mcphub.app are counted (version, language, hashed IP); DISABLE_UPDATE_CHECK=true | https://www.mcphub.app/legal/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- ToolHive (containers, desktop app), Agentgateway (also LLM traffic), LocalMCP (own Mac data) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Requirements, local-embedding route and security points, in 9 languages.
