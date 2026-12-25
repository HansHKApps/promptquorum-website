# MemOS (read for /power-local-llm/memos-review)

## 1. Not said up front
- server_api.py attaches no authentication to the memory routes | https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py | read 2026-12-25
- Compose publishes API, Neo4j and Qdrant ports; default Neo4j password | https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml | read 2026-12-25
- Example env points at Alibaba DashScope | https://github.com/MemTensor/MemOS/blob/main/docker/.env.example | read 2026-12-25

## 2. Known problems
- Open issue 2553: auth module accepts any request when INTERNAL_SERVICE_SECRET is unset; reported line still on main | https://github.com/MemTensor/MemOS/issues/2553 | read 2026-12-25

## 3. Reasons for care
- Local plugin telemetry on by default (counts, provider names; maker says no text) | https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md | read 2026-12-25
- No privacy policy found on memos.memtensor.com/en/privacy, /docs/en/privacy, memos-dashboard.openmem.net/privacy (404) | read 2026-12-25

## 4. Alternatives (and when each is better)
- Hindsight, Letta, Cognee, Memmy Agent (same organisation): choose by where memory should live; not tested

## 5. What our page adds
- Exposure check before self-hosting, edition-by-edition data location
