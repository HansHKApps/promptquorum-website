# ZettaBrain RAG (read for /power-local-llm/zettabrain-rag-review)

## 1. Not said up front
- The 1.0.0 web page lists and pre-selects a hosted free trial (25 requests); prompts with retrieved text go to a proxy | https://github.com/olajide-zettabrain/zettabrain-rag/blob/main/zettabrain_rag/server.py and trial.py, static/app.js | read 2026-12-25 (code read, not run)
## 2. Known problems
- phi4-mini on CPU: 2-5 min per answer (project figure) | https://github.com/olajide-zettabrain/zettabrain-rag#readme | read 2026-12-25
- No LICENSE file in the repo although MIT is declared | same repo | read 2026-12-25
- Teams repository link on the site returns 404 | https://github.com/olajide-zettabrain/zettabrain-teams | read 2026-12-25
## 3. Reasons for care
- Server default host 0.0.0.0, login off by default | cli.py, auth.py | read 2026-12-25
- Package marked alpha in pyproject | pyproject.toml | read 2026-12-25
## 4. Alternatives (and when each is better)
- PrivateGPT: API layer; AnythingLLM: desktop app; Onyx: team search | our reviews of each | read 2026-12-25
## 5. What our page adds
- Trial routing, network defaults and licence-file gap in one place.
