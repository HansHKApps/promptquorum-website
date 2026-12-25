# Claude-Mem (read for /power-local-llm/claude-mem-review)

## 1. Not said up front
- Default memory-writing provider is `claude` | https://docs.claude-mem.ai/configuration | read 2026-12-25
- A local preset without a model ID falls through to Claude | https://docs.claude-mem.ai/usage/openai-compatible-provider | read 2026-12-25
- Usage analytics (PostHog) and daily auto-update are on by default | https://github.com/thedotmack/claude-mem | read 2026-12-25

## 2. Known problems
- Versions before 17.19.0 stored and sent secrets in plain text on a default install (advisory published 2026-12-24) | https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv | read 2026-12-25
- Copilot CLI, Goose, Roo Code, Warp, Zed, Amp: memory search only, sessions not recorded (README) | https://github.com/thedotmack/claude-mem | read 2026-12-25

## 3. Reasons for care
- Worker API trusts any loopback process unless CLAUDE_MEM_LOCAL_API_TOKEN is set | https://docs.claude-mem.ai/configuration | read 2026-12-25
- README: CMEM is a token created by a third party, officially embraced by the creator | https://github.com/thedotmack/claude-mem | read 2026-12-25
- Privacy page says memory leaves the device only with cloud sync; provider and analytics are separate paths in the docs | https://cmem.ai/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- LongMemory, Cognee, Letta (building your own agent / self-hosted store), Screenpipe (searching what was on screen) | existing PromptQuorum reviews

## 5. What our page adds
- Local-model setup steps, default data paths and hosted prices in one place (https://cmem.ai/pricing, read 2026-12-25)

## Not found
- No company or country on privacy, terms or about pages; /impressum returns 404 (read 2026-12-25).
- Not tested by PromptQuorum.
