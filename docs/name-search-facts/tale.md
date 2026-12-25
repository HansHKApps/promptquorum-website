# Tale (read for /power-local-llm/tale-review)

## 1. Not said up front
- A local chat provider only controls where chat requests go; embeddings, speech, tools and other providers use their own routes | https://docs.tale.dev/tutorials/admin/connect-local-provider.md | read 2026-12-25
- Tale does not install or load the model server; inside a container localhost means that container; private hosts need a deployment-wide opt-in (TALE_ALLOW_PRIVATE_PROVIDER_HOSTS=1) | https://docs.tale.dev/self-hosted/configuration/providers.md | read 2026-12-25
- Coding agents reach the model through a separate sandbox gateway, so a working chat does not confirm the agent path | https://docs.tale.dev/self-hosted/configuration/providers.md | read 2026-12-25
- Self-hosting alone does not keep every request local (README: "Where does my data go?") | https://github.com/tale-project/tale | read 2026-12-25
- Enterprise: CHF 250 per month plus VAT billed yearly with two months free, 25 users and 1 TB included; CHF 12 (EUR 14) per user per month and CHF 10 (EUR 12) per extra TB per month listed; model usage billed at the provider's rates | https://tale.dev/pricing | read 2026-12-25

## 2. Known problems
- ARM64 hosts need amd64 emulation for the bundled object store (Docker Desktop includes it); a busy port 443 must be freed manually with the published v0.5.70 CLI; Incus deployment is experimental; sandbox Docker is off by default because enabling it permits privileged nested Docker | https://docs.tale.dev/self-hosted/install/quickstart.md | read 2026-12-25
- Release 0.5.115 notes: a person's saved NAS connection is used only by automations that person or an admin has set up (a rule of the new Projects-from-folders template, not a reported vulnerability) | https://github.com/tale-project/tale/releases/tag/v0.5.115 | read 2026-12-25
- RAM and CPU minimums are not stated in the install guide | https://docs.tale.dev/self-hosted/install/quickstart.md | read 2026-12-25 ("we found nothing", not "there are none")

## 3. Reasons for care
- Vendor subscriptions (Claude Code, Codex etc.) are placed in the agent session environment, cannot be used as ordinary chat credentials and bypass Tale's gateway metering and spending caps | https://docs.tale.dev/platform/agents/harnesses.md | read 2026-12-25
- Explicitly granted secrets and Git access may be available inside the sandbox | https://docs.tale.dev/platform/agents/harnesses.md | read 2026-12-25
- Maker is Ruler GmbH, Spiez, Switzerland; privacy policy refers to the Swiss FDPIC; terms apply Swiss law | https://tale.dev/legal/privacy-policy , https://tale.dev/legal/terms-of-service | read 2026-12-25
- Licence MIT; Community and Enterprise include the same product features | https://github.com/tale-project/tale | read 2026-12-25

## 4. Alternatives (and when each is better)
- n8n (/power-local-llm/n8n-review): workflow automation with AI nodes when the job is a fixed automation, not a shared task board for agents.
- Dify (/power-local-llm/dify-ai-workflow-builder-review): building agent or retrieval apps with a visual builder.
- OpenClaw (/power-local-llm/openclaw-review): orchestration framework for agent workflows.
- Agent Zero (/power-local-llm/agent-zero-review): a minimal autonomous agent when no team workspace is needed.
(Positioning taken from the directory tiles of those apps, not tested.)

## 5. What our page adds
- The local-model limits (chat only), install needs, the price list and the data-flow statements in one place, each attributed; no hands-on testing was done.
