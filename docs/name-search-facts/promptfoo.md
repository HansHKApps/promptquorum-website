# Promptfoo (read for /power-local-llm/promptfoo-review)

## 1. Not said up front
- A remote service generates red-team adversarial inputs by default; opt out with PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true; local generation is said to be weaker and some plugins require remote generation | https://www.promptfoo.dev/docs/red-team/configuration/ | read 2026-12-25
- Telemetry is on by default and includes email and user ID when account info is in the local config; no prompts or outputs | https://www.promptfoo.dev/docs/configuration/telemetry/ | read 2026-12-25
- OpenAI agreed to acquire Promptfoo; project stays open source | https://www.promptfoo.dev/blog/promptfoo-joining-openai/ | read 2026-12-25
## 2. Known problems
- No GitHub security advisories were listed for the repository | https://github.com/promptfoo/promptfoo/security/advisories | read 2026-12-25
- Self-hosted server has no built-in authentication and is not recommended for production | https://www.promptfoo.dev/docs/usage/self-hosting/ | read 2026-12-25
## 3. Reasons for care
- share uploads prompts, vars, outputs and traces | https://www.promptfoo.dev/docs/usage/sharing/ | read 2026-12-25
- Custom code runs unsandboxed | https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md | read 2026-12-25
- Shared inputs and outputs are stored at the shared location for two weeks | https://www.promptfoo.dev/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- ChainForge for visual comparison; Langfuse for traces from running apps; Agenta for team prompts; Kiln for a desktop app | https://www.promptquorum.com/directory | read 2026-12-25
## 5. What our page adds
- Puts the remote-generation default on the first screen | https://www.promptfoo.dev/docs/red-team/configuration/ | read 2026-12-25
