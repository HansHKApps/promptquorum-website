# Kwant (read for /power-local-llm/kwant-review)

## 1. Not said up front
- Quickstart: "At least one AI account. Any one of these is enough": a Claude, ChatGPT or Grok account, or an Anthropic, OpenAI or xAI API key; Ollama is not named there | https://github.com/alexsergivan/kwant/blob/main/README.md | read 2026-12-25
- Local models are supported through Ollama ("models you've pulled into a local Ollama server, with no account or key") and a custom OpenAI- or Anthropic-compatible server | https://kwant.si/docs/models | read 2026-12-25
- First start downloads the Laya router and its model (about 420 MB) from PyPI and Hugging Face; --no-laya skips it | README | read 2026-12-25
- Linux and Windows apps are beta; Linux app tested only in containers; no ARM Linux app yet | README | read 2026-12-25
## 2. Known problems
- Mac app is signed ad hoc, not notarized, so macOS blocks the first start (Open Anyway); the Windows installer is not code-signed (SmartScreen warning) | README | read 2026-12-25
- Version history: versions up to mac-v0.1.0 are MIT OR Apache-2.0; current code AGPL-3.0, commercial license on request | https://kwant.si/terms | read 2026-12-25
## 3. Reasons for care
- Account failover: when one of your accounts runs out of usage the turn moves to the next one in your order, on any engine; accounts include Claude/Codex/Grok CLI logins | https://kwant.si/docs/accounts | read 2026-12-25
- Not affiliated with Anthropic, OpenAI, xAI, Google or Apple (terms) | https://kwant.si/terms | read 2026-12-25
- Risky steps (git push, network calls, changes outside the folder) ask first on the default setting; payments always ask | README | read 2026-12-25
- No telemetry; the website uses cookie-free Cloudflare analytics; "run as a private open-source project", governed by Slovenian law | https://kwant.si/privacy , /terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- Eigent (/power-local-llm/eigent-review), Paperclip (/power-local-llm/paperclip-review), NanoClaw (/power-local-llm/nanoclaw-review) | our own reviews | 2026-12-25
## 5. What our page adds
- Plain statement that local models are an option beside the account-based default, the first-start download, the beta status and the failover behaviour.
- Release mac-v0.12.40 published 2026-12-25; commits to main 2026-12-25.
