# SQLBot (read for /power-local-llm/sqlbot-review)

## 1. Not said up front
- README one-line install uses --privileged=true and a published default login | https://github.com/dataease/SQLBot/blob/main/docs/README.en.md | read 2026-12-25
- Compose file presets the internal database password | https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml | read 2026-12-25
- No active Ollama or vLLM preset; local servers use the generic OpenAI-compatible entry | frontend/src/entity/supplier.ts | read 2026-12-25

## 2. Known problems
- v1.10.4 release notes list security fixes (path traversal, injection, weak password hashing, fixed encryption key) | https://github.com/dataease/SQLBot/releases/tag/v1.10.4 | read 2026-12-25

## 3. Reasons for care
- Modified GPLv3: logo and copyright notices may not be removed | https://github.com/dataease/SQLBot/blob/main/LICENSE | read 2026-12-25
- sqlbot.org answered 403 to an automated request; nothing from it was used | read 2026-12-25

## 4. Alternatives (and when each is better)
- Chat2DB, Wren AI, Dux, Kangaroo | the tools' PromptQuorum reviews

## 5. What our page adds
- The default-install settings stated up front, plus a comparison with four neighbouring tools.
