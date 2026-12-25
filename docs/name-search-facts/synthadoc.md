# Synthadoc (read for /power-local-llm/synthadoc-review)

## 1. Not said up front
- The README defaults to the Gemini Flash cloud model; "Ollama: runs locally, no key (the local LLM needs a GPU)" | https://github.com/axoviq-ai/synthadoc#readme (Set your API keys) | read 2026-12-25
- Source text goes to the configured LLM provider; README: "no cloud dependency except the LLM API itself" | same README, "Local-first" row | read 2026-12-25
## 2. Known problems
- CPU-only Ollama: about 15 minutes for one query (i7 laptop, qwen3.5:4b); Apple Silicon 1 to 3 minutes is an estimate the maker did not measure | https://raw.githubusercontent.com/axoviq-ai/synthadoc/main/docs/user-quick-start-guide.md ("Running Ollama without a GPU") | read 2026-12-25
- Open issues 679, 680, 681 (opened 2026-12-25): staged pages overwrite each other; re-ingested source keeps old text; promoted candidates lack a ROUTING.md branch | https://github.com/axoviq-ai/synthadoc/issues | read 2026-12-25
- CJK text stays on keyword search (no semantic search) | README feature table | read 2026-12-25
## 3. Reasons for care
- Sign-in off by default; Docker command binds 127.0.0.1 and README warns publishing the port would expose it | README Docker step 3 | read 2026-12-25
- Licence AGPL-3.0 | https://api.github.com/repos/axoviq-ai/synthadoc (license field) | read 2026-12-25
- Axoviq privacy policy covers website and report forms; does not say whether the software sends telemetry; README says request traces stay local | https://axoviq.com/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Atomic (tags and links Markdown notes), Basic Memory (Markdown memory over MCP), Open Notebook (self-hosted notebook) | our reviews | read 2026-12-25
## 5. What our page adds
- Model default, GPU limit, open bugs and licence in one place. HQ: privacy policy says Toronto, Canada; no imprint/terms page (404).
