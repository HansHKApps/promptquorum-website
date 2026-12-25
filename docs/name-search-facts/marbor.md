# Marbor (read for /power-local-llm/marbor-review)

## 1. Not said up front
- The project's own matrix marks 1 of 20 runtime/GPU combinations as validated (Ollama + NVIDIA), 16 untested, 3 unsupported | https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md | read 2026-12-25
- The "43x" figure compares the fastest warm sample (0.4 s) with the median cold start; medians are 17.3 s cold (n=3) and 8.1 s warm (n=10) | README | read 2026-12-25
## 2. Known problems
- Single instance, no high availability; write-queue drops of log entries from about 200-300 req/s | LIMITATIONS.md | read 2026-12-25
- Losing the encryption key is unrecoverable; a missing key file is silently regenerated | LIMITATIONS.md | read 2026-12-25
## 3. Reasons for care
- Default login admin/admin until changed; admin port 8080 listens on all interfaces; no TLS built in | SECURITY.md | read 2026-12-25
- A commercial offering is planned | ROADMAP.md | read 2026-12-25
- 3 GitHub stars; commits are from one person plus a dependency bot | GitHub API | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM (many cloud providers), Plano, ClawRouter: see our reviews
## 5. What our page adds
- Validation matrix and benchmark reading up front; setup and security facts in one place
