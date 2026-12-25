# New API (read for /power-local-llm/new-api-review)

## 1. Not said up front
- The Compose file ships the sample password 123456 for PostgreSQL and Redis and publishes port 3000 on all interfaces; the README says to replace the passwords | https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml | read 2026-12-25
- AGPL section 7 terms require modified versions to keep an attribution notice and a link to the project | https://github.com/QuantumNous/new-api/blob/main/NOTICE | read 2026-12-25

## 2. Known problems
- Advisory: integer overflow in quota billing (critical, published 2026-07-09, fixed from 1.0.0-rc.18) | https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr | read 2026-12-25
- Advisory: user list API exposed the root access token (critical, published 2026-07-03, fixed in 1.0.0-rc.7) | https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57 | read 2026-12-25
- Open user report: Codex CLI through New API used noticeably more tokens than direct, suspected prompt cache | https://github.com/QuantumNous/new-api/issues/3389 | read 2026-12-25
- Open user report: Claude Code to a DeepSeek upstream over the OpenAI format returns a 400 reasoning_content error | https://github.com/QuantumNous/new-api/issues/4543 | read 2026-12-25

## 3. Reasons for care
- README: users must hold upstream keys and accounts lawfully and follow upstream terms; public or resale services need filings first | https://github.com/QuantumNous/new-api | read 2026-12-25
- A Codex channel type relays a ChatGPT account sign-in token | https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex | read 2026-12-25
- No privacy policy or imprint found on newapi.ai | https://www.newapi.ai | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM, Olla, Inference Gateway, LLM Router: see their reviews.

## 5. What our page adds
- Passwords, port, advisories, licence terms and the Codex channel in one place.
