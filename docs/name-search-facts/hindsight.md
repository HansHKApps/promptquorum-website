# Hindsight (read for /power-local-llm/hindsight-review)

## 1. Not said up front
- Runs without authentication by default; API binds to 0.0.0.0; MCP endpoint open by default | https://hindsight.ai/oss/developer/configuration | read 2026-12-25
- Default embedding model BAAI/bge-small-en-v1.5 is English-only | https://hindsight.ai/oss/developer/multilingual | read 2026-12-25
- The LLM is always external to the Docker image, also for local inference | https://hindsight.ai/oss/developer/installation | read 2026-12-25

## 2. Known problems
- Full image about 4.5 GB; with knowledge banks plan on 8 GB RAM | https://hindsight.ai/oss/developer/installation | read 2026-12-25
- Embedded database is not recommended for production | same page | read 2026-12-25

## 3. Reasons for care
- The README quick start uses an OpenAI key, so memory processing goes to a cloud provider unless changed | https://github.com/hindsightai/hindsight | read 2026-12-25
- Subscription providers (claude-code, openai-codex) are documented for personal development use only | https://hindsight.ai/oss/developer/models | read 2026-12-25

## 4. Alternatives (and when each is better)
- Letta, cognee, total-agent-memory, LongMemory: see their reviews.

## 5. What our page adds
- Login, language, memory and data-flow limits in one place.
