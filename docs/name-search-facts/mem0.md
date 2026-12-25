# Mem0 (read for /power-local-llm/mem0-review)

## 1. Not said up front
- Library defaults to OpenAI models; fully local needs Ollama + local vector store | https://docs.mem0.ai/cookbooks/companions/local-companion-ollama | read 2026-12-25
- Telemetry to PostHog on by default, MEM0_TELEMETRY=False | https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py | read 2026-12-25
- Self-hosted server bundles openai/anthropic/gemini only | https://github.com/mem0ai/mem0/blob/main/server/main.py | read 2026-12-25
## 2. Known problems
- User report: ADD-only extraction may surface stale facts | https://github.com/mem0ai/mem0/issues/4956 | read 2026-12-25
## 3. Reasons for care
- Memories may hold personal data; hosted platform run by a US company | https://mem0.ai/privacy-policy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Hindsight, Letta, Basic Memory | PromptQuorum tiles
## 5. What our page adds
- The two defaults to change, and the server limitation, in one place.
