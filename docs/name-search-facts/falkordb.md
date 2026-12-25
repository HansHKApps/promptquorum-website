# FalkorDB (read for /power-local-llm/falkordb-review)

## 1. Not said up front
- The getting-started Docker command starts with no authentication | https://docs.falkordb.com/getting-started | read 2026-12-25
- That command uses --rm and mounts no volume (the README quick start mounts ./data) | https://docs.falkordb.com/getting-started , https://github.com/FalkorDB/FalkorDB#readme | read 2026-12-25
## 2. Known problems
- No Windows module file in release v6.4.0 | https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0 | read 2026-12-25
- Redis 7.x not supported | https://docs.falkordb.com/getting-started | read 2026-12-25
## 3. Reasons for care
- Dual license SSPLv1 / AGPLv3 | https://docs.falkordb.com/references/license | read 2026-12-25
- GraphRAG SDK README examples use OpenAI models | https://github.com/FalkorDB/GraphRAG-SDK | read 2026-12-25
## 4. Alternatives (and when each is better)
- cognee (memory engine), Graphify (codebase graph), Qdrant (vector search only) | directory records | read 2026-12-25
## 5. What our page adds
- Authentication gap, persistence step and license choice in one place
