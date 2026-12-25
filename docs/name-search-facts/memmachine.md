# MemMachine (read for /power-local-llm/memmachine-review)

## 1. Not said up front
- docker-compose.yml falls back to default passwords for Postgres and Neo4j | https://github.com/MemMachine/MemMachine/blob/main/docker-compose.yml | read 2026-12-25
- Database and server ports are published without a host address | https://github.com/MemMachine/MemMachine/blob/main/docker-compose.yml | read 2026-12-25
- A language model and an embedding model are required; the quickstart lists an OpenAI API key | https://docs.memmachine.ai/getting_started/quickstart | read 2026-12-25
## 2. Known problems
- Open report: MEMMACHINE_CONFIG_API=0 turns the configuration API on | https://github.com/MemMachine/MemMachine/issues/1926 | read 2026-12-25
- Open report: embedding calls have no timeout | https://github.com/MemMachine/MemMachine/issues/1771 | read 2026-12-25
## 3. Reasons for care
- Managed cloud plan is paid (Pro 79 USD per project per month) | https://memmachine.ai/pricing/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Mem0: memory library with hosted option | /power-local-llm/mem0-review
- Letta: agents that manage their own memory | /power-local-llm/letta-review
- Cognee: knowledge-graph memory | /power-local-llm/cognee-review
## 5. What our page adds
- Default passwords and published ports on the first screen, with what to change.
