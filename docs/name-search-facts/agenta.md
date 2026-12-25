# Agenta (read for /power-local-llm/agenta-review)

## 1. Not said up front
- Self-hosted local agent runs (the default) are not isolated: they share the runner container, its environment (runner token, Daytona key if set) and mounts | https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security | read 2026-12-25
- The README says each session runs in its own isolated sandbox; the self-host docs say otherwise for local runs | https://github.com/Agenta-AI/agenta/blob/main/README.md | read 2026-12-25
- Sign-ups are open by default on a new self-hosted instance | https://agenta.ai/docs/self-host/quick-start | read 2026-12-25
- Standard .gh Compose files and the Helm chart block Ollama on a private or plain-HTTP address until egress flags are set | https://agenta.ai/docs/self-host/reference/networking | read 2026-12-25
## 2. Known problems
- Security advisories published 2026-12-16/17 include critical flaws; highest fixed version seen v0.133.6 | https://github.com/Agenta-AI/agenta/security/advisories | read 2026-12-25
- Agenta Cloud flaw exposing other projects' provider keys, fixed February 2026; self-hosted not affected | GHSA-wv8q-g8f8-mcw7 | read 2026-12-25
## 3. Reasons for care
- Telemetry on by default (no prompts, traces or outputs per docs); install ping and update check have separate behaviour | https://agenta.ai/docs/self-host/reference/telemetry | read 2026-12-25
- Without a license key: one project per organization; free registration key lifts it | https://agenta.ai/docs/self-host/reference/license-keys | read 2026-12-25
- Product repositioned from LLMOps to agent workspace; same repository and company | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Agent Zero: a single autonomous agent for one user (PromptQuorum directory record)
- OpenClaw: assistant/agent workflow framework (PromptQuorum directory record)
- n8n: fixed, drawn workflows (Agenta README comparison)
## 5. What our page adds
- Sandbox default, sign-up default, minimum safe version and local model egress flags in one place.
