# Songe (read for /power-local-llm/songe-review)

## 1. Not said up front
- Six full Deep Dream runs on rented machines took roughly 2 to 4.5 hours; the check refused the new version in five and adopted it in one | https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md | read 2026-12-25
- Alpha status (version 0.1.0a17, Development Status 3 - Alpha) | https://github.com/sous-labs/songe/blob/main/ROADMAP.md | read 2026-12-25
- Training needs Apple silicon or NVIDIA/AMD GPU; end-to-end tests listed only on Apple silicon and NVIDIA | https://github.com/sous-labs/songe#readme | read 2026-12-25
- It records agent conversations by default (opt-out header or #nolearn) | https://github.com/sous-labs/songe#readme | read 2026-12-25
## 2. Known problems
- Hardware table: 5090 runs with a model server out of memory or impractical; Flash-Next run needed the user's llama-server stopped | https://github.com/sous-labs/songe/blob/main/docs/HARDWARE.md | read 2026-12-25
## 3. Reasons for care
- songe init adds a login service, provider entries in opencode and pi (with backup) and a songe folder in LM Studio's models folder | https://github.com/sous-labs/songe#readme | read 2026-12-25
- Frontier distillation can use a Claude Code or Codex login; the plan's terms apply; Codex can read files and what it reads goes to OpenAI unredacted | https://github.com/sous-labs/songe/blob/main/docs/FAQ.md | read 2026-12-25
- songe forget deletes recorded conversations; learned versions stay | https://github.com/sous-labs/songe#readme | read 2026-12-25
- No privacy-policy or imprint page on souslabs.ai | https://souslabs.ai/songe | read 2026-12-25
## 4. Alternatives (and when each is better)
- Unsloth, Axolotl, LLaMA-Factory (fine-tune models you point them at)
## 5. What our page adds
- Measured Dream outcomes, hardware limits and recording behaviour in one place
