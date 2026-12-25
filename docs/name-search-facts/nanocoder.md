# Nanocoder (read for /power-local-llm/nanocoder-review)

## 1. Not said up front
- Shell commands run with full user privileges unless the sandbox is enabled; default off; no Windows support | https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md | read 2026-12-25
- Automatic tool profile reduces tools and hides MCP tools for models up to 15B | https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md | read 2026-12-25
## 2. Known problems
- Ollama default context window too small for agent work | https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md | read 2026-12-25
## 3. Reasons for care
- Yolo mode runs every tool without a prompt; run mode defaults to auto-accept | https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md | read 2026-12-25
- Custom tools and MCP are not sandboxed | https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenCode, Aider, Crush | /power-local-llm/opencode-review | read 2026-12-25
## 5. What our page adds
- Sandbox, mode and small-model facts in one place
