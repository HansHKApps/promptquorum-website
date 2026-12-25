# DevoxxGenie (read for /power-local-llm/devoxxgenie-review)

## 1. Not said up front
- CLI runner presets include --dangerously-skip-permissions (Claude Code), --allow-all (Copilot), --full-auto (Codex), --yolo (Kimi); runner edits do not go through the built-in write tools | https://genie.devoxx.com/docs/features/cli-runners and https://genie.devoxx.com/docs/features/agent-mode | read 2026-12-25
## 2. Known problems
- Open: chat times out after about 300 s with Ollama despite a longer configured timeout | https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486 | read 2026-12-25
## 3. Reasons for care
- Web search, remote MCP servers and external runners contact other services even with a local model; raw debug logging captures conversation text | https://genie.devoxx.com/docs/configuration/privacy-and-analytics | read 2026-12-25
- Analytics sent only after the consent notice is acknowledged | https://genie.devoxx.com/docs/configuration/privacy-and-analytics | read 2026-12-25
## 4. Alternatives (and when each is better)
- Cline, Kilo Code (also VS Code), Twinny (VS Code completion and chat) | PromptQuorum reviews
## 5. What our page adds
- The runner flags next to the built-in approval rules
