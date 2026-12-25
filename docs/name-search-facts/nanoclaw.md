# NanoClaw (read for /power-local-llm/nanoclaw-review)

## 1. Not said up front
- Default model is Claude via the Claude Agent SDK; Ollama / OpenCode are added by skills | https://github.com/nanocoai/nanoclaw#readme | read 2026-12-25
- Setup and uninstall diagnostics go to PostHog unless NANOCLAW_NO_DIAGNOSTICS=1 | https://github.com/nanocoai/nanoclaw#readme | read 2026-12-25
## 2. Known problems
- Direct Ollama route re-reads the system prompt each reply without the cache proxy | https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md | read 2026-12-25
- Published advisories, incl. critical GHSA-j39m-796j-gjm3 (fixed 2026.11.0-rc.1) | https://github.com/nanocoai/nanoclaw/security/advisories | read 2026-12-25
## 3. Reasons for care
- Outbound agent traffic blocked only with NANOCLAW_EGRESS_LOCKDOWN=true | https://github.com/nanocoai/nanoclaw#readme | read 2026-12-25
- Privacy policy also covers the separate hosted platform nano.me | https://nanoclaw.dev/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenClaw (broader), ZeroClaw (single Rust binary), nanobot (lightweight) (see their reviews)
## 5. What our page adds
- Default model, local route with its limit, data sent and advisories in one place; RAM 4 GB / 16 GB (README, docs/ollama.md)
