# memU (read for /power-local-llm/memu-review)

## 1. Not said up front
- Cloud content, embeddings and complete API keys are not encrypted at rest | https://memu.so/privacy | read 2026-12-25
- Client telemetry is enabled in the shipped config; events go to api.memu.so; counts, not content per code comments | https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py | read 2026-12-25
- The host agent itself distills sessions; the memory service makes no chat model calls | https://github.com/NevaMind-AI/memU | read 2026-12-25

## 2. Known problems
- README support matrix: Linux Codex cannot memorize; ChatGPT Chat and Claude Chat/Cowork unsupported | https://github.com/NevaMind-AI/memU | read 2026-12-25
- PyPI newest stable 0.10.0 while GitHub lists release 3.0.0-beta.0 | https://pypi.org/project/memu-cli/ , https://github.com/NevaMind-AI/memU/releases | read 2026-12-25

## 3. Reasons for care
- Setup edits agent instruction files and registers a scheduled task | https://github.com/NevaMind-AI/memU | read 2026-12-25
- Config file holds credentials in plaintext | https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md | read 2026-12-25
- memu.pro/privacy-policy (MemU Technologies, Inc., US) and memu.so/privacy (NEVAMIND AI PTE. LTD.) name different companies | both URLs | read 2026-12-25

## 4. Alternatives (and when each is better)
- Letta: building agents with memory. Cognee: graph memory engine. Memanto: shared memory with Docker/Ollama. See our reviews.

## 5. What our page adds
- Storage, encryption and telemetry facts from three documents in one place.
