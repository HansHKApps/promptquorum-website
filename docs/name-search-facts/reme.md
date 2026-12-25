# ReMe (read for /power-local-llm/reme-review)

## 1. Not said up front
- The website install page asks for reme-ai 0.5 or newer; the newest PyPI release was 0.4.2.3 | https://reme.agentscope.io/en/start/installation and https://pypi.org/project/reme-ai/ | read 2026-12-25
- The README's example settings point to DashScope (Alibaba cloud) | https://github.com/agentscope-ai/ReMe#readme | read 2026-12-25
- ReMe 5 docs: the full service watches Codex and Claude Code session logs by default and may send them to the configured model | https://reme.agentscope.io/en/guide/connector | read 2026-12-25
## 2. Known problems
- Open report: dream integrate step hangs and blocks the service | https://github.com/agentscope-ai/ReMe/issues/661 | read 2026-12-25
- Open report: auto_memory can overwrite session provenance | https://github.com/agentscope-ai/ReMe/issues/762 | read 2026-12-25
## 3. Reasons for care
- The website showed no privacy policy or legal notice | https://reme.agentscope.io/ | read 2026-12-25
- ReMe 5 is announced for the end of 2026, so commands may change | https://github.com/agentscope-ai/ReMe#readme | read 2026-12-25
## 4. Alternatives (and when each is better)
- Basic Memory: shared Markdown notes over MCP | /power-local-llm/basic-memory-review
- Mem0: memory library for your own application | /power-local-llm/mem0-review
- agentmemory: coding-agent memory | /power-local-llm/agentmemory-review
## 5. What our page adds
- The version gap between website and PyPI, and where memory text is sent, on the first screen.
