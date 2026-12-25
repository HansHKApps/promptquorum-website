# OwnPilot (read for /power-local-llm/ownpilot-review)

## 1. Not said up front
- Only Config Center credentials are encrypted; memories and conversations are stored as plain text in the database (README). The changelog says earlier documentation claimed encrypted memories, PII redaction and plugin isolation; SECURITY.md still describes encrypted memories. | https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md, https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md | read 2026-12-25
- Private or loopback model server addresses need OWNPILOT_ALLOW_LOCAL_LLM_URL=true on the current main branch. | https://github.com/ownpilot/OwnPilot/blob/main/.env.example | read 2026-12-25

## 2. Known problems
- Open issue 122 (user report, 2026-12-14, v0.8.3): first-run Docker setup fails in four ways. Current main not checked. | https://github.com/ownpilot/OwnPilot/issues/122 | read 2026-12-25

## 3. Reasons for care
- The Compose file defaults AUTH_TYPE to none and publishes port 8080. | https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml | read 2026-12-25
- Agents can run code, shell commands and browser actions; local execution mode runs on the host. | https://github.com/ownpilot/OwnPilot | read 2026-12-25

## 4. Alternatives (and when each is better)
- QwenPaw, Hermes Agent, Leon, Khoj: see the PromptQuorum reviews. | PromptQuorum reviews | read 2026-12-25

## 5. What our page adds
- Storage and default-authentication facts next to the feature list, and the release versus main difference.
