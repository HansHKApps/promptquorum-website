# total-agent-memory (read for /power-local-llm/total-agent-memory-review)

## 1. Not said up front
- Claude Code capture hooks write prompts, tool output and transcript extractions to disk | https://totalmemory.dev/docs/concepts/privacy | read 2026-12-25
- First start downloads about 370 MB of models | https://github.com/vbcherepanov/total-agent-memory (README) | read 2026-12-25
## 2. Known problems
- Changelog 15.0.0: back up the database before upgrading; schema migrations run on first start | https://github.com/vbcherepanov/total-agent-memory (CHANGELOG) | read 2026-12-25
## 3. Reasons for care
- Redaction is pattern-based, "a safety net, not a guarantee" | https://totalmemory.dev/docs/concepts/privacy | read 2026-12-25
- Weekly update check contacts GitHub (TAM_UPDATE_CHECK=0 disables); configured cloud providers receive text | same | read 2026-12-25
- Single independent developer, no company or grant | https://github.com/vbcherepanov/total-agent-memory (README) | read 2026-12-25
- Paid team support plans (from USD 4,800 per year) | https://totalmemory.dev/pricing | read 2026-12-25 (no figure used in the article)
## 4. Alternatives (and when each is better)
- claude-mem, LongMemory, ReMynd, Cognee | PromptQuorum directory reviews | read 2026-12-25
## 5. What our page adds
- What is written to disk, what leaves the machine, what was not verified; no testing claimed.
