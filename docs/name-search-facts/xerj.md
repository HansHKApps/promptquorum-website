# XERJ (read for /power-local-llm/xerj-review)

## 1. Not said up front
- Query-1 / Query-1.5 facts model is only in release binaries, built with proprietary crates not in the public source | https://github.com/xerj-org/xerj#readme | read 2026-12-25

## 2. Known problems
- Release candidate (v1.0.0-rc.107); SECURITY.md states release-candidate phase | releases page | read 2026-12-25

## 3. Reasons for care
- --insecure (quick start) turns off TLS and API-key auth | README | read 2026-12-25
- hub pull and MCP hub tools send corpus review feedback by default; XERJ_DISABLE_FEEDBACK=true | docs/recipes/air-gapped-deployment.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- QMD: Markdown notes | /power-local-llm/qmd-review
- Qdrant: vector database | /power-local-llm/qdrant-review
- txtai: Python library | /power-local-llm/txtai-embedded-vector-database-review

## 5. What our page adds
- Closed component, default feedback and dev flag together.
