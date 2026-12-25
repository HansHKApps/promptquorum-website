# opencodex (read for /power-local-llm/opencodex-review)

## 1. Not said up front
- Needs a provider account or API key; sits in front of OpenAI Codex; no model of its own | https://opencodex.me/getting-started/installation/ | read 2026-12-25
- Local models only through a separate local server (Ollama, vLLM, LM Studio, oMLX, Rapid-MLX presets) | https://opencodex.me/guides/providers/ | read 2026-12-25
- Daily anonymous usage report after a notice is seen and not declined; opt-out via `ocx telemetry disable`, OCX_TELEMETRY=0, DO_NOT_TRACK=1 | https://opencodex.me/guides/telemetry/ | read 2026-12-25
- Desktop app is beta; Windows .msi not code-signed yet (SignPath rollout) | https://github.com/lidge-jun/opencodex | read 2026-12-25
## 2. Known problems
- 187 open issues at the time of reading (young project, created 2026-06-18) | https://github.com/lidge-jun/opencodex/issues | read 2026-12-25
- Site warns some providers may restrict accounts used through third-party proxies | https://opencodex.me/ | read 2026-12-25
## 3. Reasons for care
- README describes an optional ChatGPT account pool with a note that it does not endorse circumventing limits or sharing credentials | https://github.com/lidge-jun/opencodex | read 2026-12-25
- Non-loopback bind requires a client API key or shared token | https://github.com/lidge-jun/opencodex | read 2026-12-25
- No privacy policy, terms or imprint page found (paths return 404); no HQ country | https://opencodex.me/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- CC Switch (desktop manager for coding-tool providers), LiteLLM (general gateway, 100+ providers), LLM Router (self-hosted router for local and cloud models)
## 5. What our page adds
- Local-versus-cloud split, data flow and install limits in one place; no hands-on test claimed
