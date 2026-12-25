# Hermes One / Hermes Desktop (read for /power-local-llm/hermes-desktop-review)

## 1. Not said up front
- Repo design notes describe an optional Hermes One account with cloud sync of persona, memory and model choice, and Ethereum wallets on Base; the privacy page (dated June 28, 2026) mentions neither | https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md | read 2026-12-25
- Nous Research offers its own download also called Hermes Desktop | https://github.com/NousResearch/hermes-agent | read 2026-12-25
## 2. Known problems
- Windows installer not code-signed; .rpm not GPG-signed, no auto-update; WSL sudo workaround (issue 109) | README | read 2026-12-25
- Issue tracker not reviewed.
## 3. Reasons for care
- Agent can use terminal and execute code; API keys in plain-text ~/.hermes/.env by default | README | read 2026-12-25
- Local models need at least 64,000 tokens of context | https://hermesagent.com/docs/integrations/providers | read 2026-12-25
## 4. Alternatives (and when each is better)
- Hermes Agent (command line, upstream), OpenWork (file-work desktop agent), OpenClaw (chat-app assistant) | /power-local-llm/*-review
## 5. What our page adds
- Name clash, account and wallet features and local-model context requirement, in nine languages.
