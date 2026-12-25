# CodeCompanion.nvim (read for /power-local-llm/codecompanion-nvim-review)

## 1. Not said up front
- Default chat adapter is GitHub Copilot | https://codecompanion.olimorris.dev/getting-started | read 2026-12-25
- Install snippets pinned ^19.0.0 while the latest release was 20.7.0 | https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md | read 2026-12-25

## 2. Known problems
- Without a model set, the Ollama adapter's pick is not predictable | https://codecompanion.olimorris.dev/guides/running-local-models | read 2026-12-25
- Version 20.0.0 lists breaking changes | https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0 | read 2026-12-25

## 3. Reasons for care
- Auto mode writes edits without confirmation; YOLO runs every tool; permission rules are not a security boundary | https://codecompanion.olimorris.dev/guides/tool-approvals | read 2026-12-25

## 4. Alternatives (and when each is better)
- ECA, OpenCode, Cline, DevoxxGenie (existing reviews): pick by editor; not tested against each other

## 5. What our page adds
- Adapter, model, version and permission checks before the first request; links to alternatives
