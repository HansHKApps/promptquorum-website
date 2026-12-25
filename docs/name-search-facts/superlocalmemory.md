# SuperLocalMemory (read for /power-local-llm/superlocalmemory-review)

## 1. Not said up front
- About 1 in 10 session starts leaves one memory out at random, about 1 in 20 recalls swaps two neighbouring results; off with `slm measurement off` | https://github.com/qualixar/superlocalmemory#privacy | read 2026-12-25
- Pictures and documents need 16 GB RAM; answer check Laya (about 1.1 GB) installed by default on Apple Silicon | same README | read 2026-12-25
## 2. Known problems
- Open user reports #325 and #319 (user reports, fix status not checked) | https://github.com/qualixar/superlocalmemory/issues | read 2026-12-25
- No prebuilt install for Intel Macs or 32-bit Windows | README platform support | read 2026-12-25
## 3. Reasons for care
- Hooks record session and tool activity locally; AGPL-3.0-or-later with commercial licence | PRIVACY.md, COMMERCIAL-LICENSE.md | read 2026-12-25
- Optional features send data to chosen providers | PRIVACY.md (effective 2026-10-15) | read 2026-12-25
## 4. Alternatives (and when each is better)
- Mem0: own agent library. Basic Memory: readable Markdown. agentmemory: simpler coding-agent server | existing PromptQuorum reviews
## 5. What our page adds
- Puts the default self-measurement first, with the off switch, and separates benchmark setups (74.8% with GPT-4.1-mini answers, 60.4% without a language model).
