# Ollaya (read for /power-local-llm/ollaya-review)

Original source: https://ollaya.dev

## 1. Not said up front
- The desktop app alone runs on CPU only on Windows and Linux | https://ollaya.dev/download | read 2026-12-25
- Ollaya Cloud is a closed beta | https://ollaya.dev/docs/cloud | read 2026-12-25
- Model licences differ; one model is non-commercial | https://github.com/ollaya-dev/ollaya#readme | read 2026-12-25
## 2. Known problems
- Windows app is not code-signed; Linux needs glibc 2.38+, macOS 14+ on Apple silicon | https://ollaya.dev/download | read 2026-12-25
- /privacy and /terms return 404 | https://ollaya.dev/privacy | read 2026-12-25
## 3. Reasons for care
- The API has no authentication by default; OLLAYA_HOST=0.0.0.0 exposes it unless OLLAYA_API_KEY is set | https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md | read 2026-12-25
- The documented docker command publishes port 11435 | https://github.com/ollaya-dev/ollaya#readme | read 2026-12-25
## 4. Alternatives (and when each is better)
- Ollama (FAQ: serves decision models since 0.35 and is faster; https://ollaya.dev/docs/faq)
- Shimmy (small OpenAI-compatible server)
- LLM-FW (firewall in front of model calls)
## 5. What our page adds
- CPU-only desktop, signing, authentication and licence facts in one place
## Freshness
- Latest release v0.18.0 (2026-10-25) | https://github.com/ollaya-dev/ollaya/releases | read 2026-12-25
- Newest commit 2026-12-18 | https://github.com/ollaya-dev/ollaya/commits/main | read 2026-12-25
