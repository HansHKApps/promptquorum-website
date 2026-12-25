# Forge Orchestrator (read for /power-local-llm/forge-orchestrator-review)

## 1. Not said up front
- A file lock governs claims, not edits; no timeout; simultaneous claims can both succeed; autonomous forge run does not check or record locks | https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works | read 2026-12-25
- Install script edits shell profiles and adds the nxtg-forge marketplace and companion plugin to Claude Code when the claude CLI is present | https://github.com/nxtg-ai/forge-orchestrator#install | read 2026-12-25
- Auto-commit after each task is on by default | https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs | read 2026-12-25
## 2. Known problems
- High-severity .env advisory, fixed in 1.8.8 | https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4 | read 2026-12-25
- Links / pod names advisory, fixed in 1.8.7 | https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p | read 2026-12-25
- Project states it is alpha | https://forge.nxtg.ai | read 2026-12-25
## 3. Reasons for care
- "yolo" permission mode removes confirmation | https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs | read 2026-12-25
- Privacy policy says no network calls; the optional openai brain calls OpenAI | https://nxtg.ai/legal/privacy-policy and README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Emdash, Codeg, CloudCLI: when a graphical workspace or worktree isolation is wanted | directory records | read 2026-12-25
## 5. What our page adds
- Lock limits, advisories and defaults in one place.
