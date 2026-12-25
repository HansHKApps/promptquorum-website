# AutoRAG (read for /power-local-llm/autorag-review)

## 1. Not said up front
- A decision model is required; default is hosted (Dazzi Models if signed in, else OpenRouter); switchable with jev.backend "sllm" | https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md | read 2026-12-25
- Question decomposition also defaults to a hosted model | docs/guide/models.md | read 2026-12-25
- Dazzi desktop app is proprietary; error reports on by default | https://dazziapp.com/facts/ and https://api.dazziapp.com/privacy | read 2026-12-25
## 2. Known problems
- User report: table row split across PDF pages is cited without page range (open) | https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495 | read 2026-12-25
## 3. Reasons for care
- Same repo formerly held the Python RAG AutoML tool (now legacy/) | README | read 2026-12-25
- Dazzi MCP relay is not end-to-end encrypted | privacy policy | read 2026-12-25
## 4. Alternatives (and when each is better)
- QMD: Markdown notes search from the command line
- Xerj: single-binary search engine (release candidate)
## 5. What our page adds
- Shows which settings are needed before the setup is local, in 9 languages
