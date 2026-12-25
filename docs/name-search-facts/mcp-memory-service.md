# mcp-memory-service (read for /power-local-llm/mcp-memory-service-review)

## 1. Not said up front
- README REST example sets MCP_ALLOW_ANONYMOUS_ACCESS=true | https://github.com/doobidoo/mcp-memory-service#readme | read 2026-12-25
- Without the [sqlite] extra, semantic search falls back to hash embeddings | https://github.com/doobidoo/mcp-memory-service#readme | read 2026-12-25
- The HTTP server binds to 127.0.0.1:8000 by default; --host 0.0.0.0 exposes it | https://github.com/doobidoo/mcp-memory-service#readme | read 2026-12-25
## 2. Known problems
- 24 published security advisories (5 critical, 8 high, 9 medium, 2 low), each with a fixed version | https://github.com/doobidoo/mcp-memory-service/security/advisories | read 2026-12-25
- Critical: unauthenticated network access via documented default API key, 5.0.4 to 12.11.0, fixed 13.0.0 | https://github.com/doobidoo/mcp-memory-service/security/advisories/GHSA-xv2j-8j5x-m228 | read 2026-12-25
- Open report: delete dry run shows 0 for capitalized tags | https://github.com/doobidoo/mcp-memory-service/issues/2399 | read 2026-12-25
## 3. Reasons for care
- README names a single maintainer | https://github.com/doobidoo/mcp-memory-service#readme | read 2026-12-25
## 4. Alternatives (and when each is better)
- Basic Memory: Markdown notes over MCP | /power-local-llm/basic-memory-review
- agentmemory: coding-agent memory | /power-local-llm/agentmemory-review
- Total Agent Memory: another local store | /power-local-llm/total-agent-memory-review
## 5. What our page adds
- Published advisories and exposure settings on the first screen.
