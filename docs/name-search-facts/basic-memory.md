# Basic Memory (read for /power-local-llm/basic-memory-review)

## 1. Not said up front
- uv tool / Homebrew installs check every 24 h and apply updates silently; from 1.1 patch releases only | README, CHANGELOG | read 2026-12-25
- CLI sends promo and login events to Umami unless BASIC_MEMORY_NO_PROMOS=1; privacy policy describes broader telemetry | src/basic_memory/cli/analytics.py , https://basicmemory.com/privacy | read 2026-12-25
## 2. Known problems
- Report: deleted text remains in SQLite file | https://github.com/basicmachines-co/basic-memory/issues/2405 | read 2026-12-25
- Report: multilingual chunk truncation | https://github.com/basicmachines-co/basic-memory/issues/2424 | read 2026-12-25
- Report: weak Japanese search on Cloud | https://github.com/basicmachines-co/basic-memory/issues/2395 | read 2026-12-25
## 3. Reasons for care
- High advisory on unauthenticated SSE transport, patched 0.24.0 | https://github.com/basicmachines-co/basic-memory/security/advisories/GHSA-4gfv-c2mm-mvj2 | read 2026-12-25
- Cloud stores notes in the US | privacy policy | read 2026-12-25
## 4. Alternatives (and when each is better)
- total-agent-memory, claude-mem, Remembra | own directory records | read 2026-12-25
## 5. What our page adds
- Background behaviour, opt-out switches, open reports, cloud prices and alternatives in one place
