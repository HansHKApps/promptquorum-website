# OKF Agent Memory (read for /power-local-llm/okf-agent-memory-review)

## 1. Not said up front
- `okf search --for-path` lists constraints and active holds for a source file before editing | https://github.com/okf-memory/okf-agent-memory | read 2027-01-02
- The tool calls no model itself; it serves agents over MCP | https://github.com/okf-memory/okf-agent-memory | read 2027-01-02
- A hosted OKF Cloud is announced as a private beta | https://okf-memory.dev | read 2027-01-02
## 2. Known problems
- Version 0.9.2, below 1.0 | https://github.com/okf-memory/okf-agent-memory/releases/tag/v0.9.2 | read 2027-01-02
## 3. Reasons for care
- `okf pull` installs knowledge bundles from a registry or Git; agents read their content | https://github.com/okf-memory/okf-agent-memory | read 2027-01-02
- Speed and token figures are the maker's own benchmarks | https://github.com/okf-memory/okf-agent-memory | read 2027-01-02
- Anything written into the memory is committed to Git; see the maker's security notes | https://github.com/okf-memory/okf-agent-memory/blob/main/docs/security/SECURITY.md | read 2027-01-02
## 4. Alternatives (and when each is better)
- Basic Memory (notes over MCP), agentmemory (automatic capture via hooks), Hindsight (memory server)
## 5. What our page adds
- The file-path lookup, the keyword-search limit and the bundle caution in one place
