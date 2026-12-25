# marimo (read for /power-local-llm/marimo-review)

Original source: https://marimo.io

## 1. Not said up front
- The AI chat panel has a "Notebook access" selector; "Full access" lets models execute arbitrary Python on the machine and change cells and runtime state without review | https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md | read 2026-12-25
- Local models through Ollama need the openai Python package and a base_url ending in /v1 | https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md | read 2026-12-25
- Marimo joined CoreWeave (post dated 30 October 2025); the privacy policy linked from marimo's terms is CoreWeave's | https://marimo.io/blog/joining-coreweave , https://marimo.io/pages/legal/terms | read 2026-12-25

## 2. Known problems
- MCP support is documented as experimental | https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/mcp.md | read 2026-12-25

## 3. Reasons for care
- Running cells executes arbitrary code; open only projects you trust (project files can set configuration and install code) | https://github.com/marimo-team/marimo/blob/main/docs/security.md | read 2026-12-25
- `marimo run` serves notebooks as web apps; token authentication has to be configured with flags or middleware | same | read 2026-12-25

## 4. Alternatives (and when each is better)
- Zed: general code editor with native Ollama and LM Studio support
- dux: desktop app for plain-language questions about CSV, Parquet or Excel files with a local model
- Chat2DB: database client and SQL workspace

## 5. What our page adds
- Local-model setup for chat, edit and autocomplete roles, the Full access warning, the CoreWeave privacy link, comparison

## Freshness
- Release 0.26.1, 2026-12-03 | https://github.com/marimo-team/marimo/releases/tag/0.26.1
- Last substantive commit 2026-12-23 (table and Markdown fixes) | https://github.com/marimo-team/marimo/commits/main
