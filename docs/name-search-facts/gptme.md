# gptme (read for /power-local-llm/gptme-review)

## 1. Not said up front
- On GPUs with less than 24 GB VRAM Ollama defaults to 4,096 tokens of context, while gptme's system prompt and tools need about 11,000 | https://gptme.org/docs/providers-custom.html | read 2026-12-25
- The Android APK cannot run a local server; it connects to gptme.ai or to your own gptme-server | https://gptme.org/downloads/ | read 2026-12-25
- The macOS desktop build is Apple silicon only | https://github.com/gptme/gptme/releases | read 2026-12-25

## 2. Known problems
- Non-interactive runs execute tools without confirmation prompts | https://gptme.org/docs/security.html | read 2026-12-25

## 3. Reasons for care
- The agent can run shell commands and edit files; limit auto-approval with GPTME_TOOL_AUTO_APPROVE=off | https://gptme.org/docs/security.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- Aider: git-centred pair programming in the terminal | /power-local-llm/aider-review | read 2026-12-25
- opencode: terminal coding agent | /power-local-llm/opencode-review | read 2026-12-25
- goose: desktop and CLI agent built around extensions | /power-local-llm/goose-review | read 2026-12-25

## 5. What our page adds
- The Ollama context setting, the unprompted tool-run case and the Android limit on one page, in 9 languages.
