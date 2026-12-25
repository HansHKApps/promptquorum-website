# QMD (read for /power-local-llm/qmd-review)

## 1. Not said up front
- Three default GGUF models (about 300 MB, 640 MB, 1.1 GB) download from Hugging Face on first use | https://github.com/tobi/qmd#readme | read 2026-12-25
- Default embedding model is English-optimised; CJK needs a Qwen3 embedding model and re-embedding | same | read 2026-12-25
## 2. Known problems
- Changelog "Unreleased": embedding inputs kept in one batch (#1121); run `qmd embed --force` | https://github.com/tobi/qmd/blob/main/CHANGELOG.md | read 2026-12-25
- User report: `qmd embed` deadlock on Apple M5 Max (open) | https://github.com/tobi/qmd/issues/735 | read 2026-12-25
- User report: `vsearch` about 70 s on 11k vectors (open) | https://github.com/tobi/qmd/issues/952 | read 2026-12-25
## 3. Reasons for care
- HTTP MCP server endpoints are unauthenticated; localhost by default | README | read 2026-12-25
- Opt-in remote embeddings (OpenAI-compatible) and TypeSafe reranking send data off the machine | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Smart Connections (notes in Obsidian), Khoj (chat assistant), Onyx (team server) | own directory records | read 2026-12-25
## 5. What our page adds
- Download size, open reports, remote options and alternatives in one place
