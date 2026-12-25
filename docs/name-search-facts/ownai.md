# ownAI (read for /power-local-llm/ownai-review)

## 1. Not said up front
- The home page calls ownAI "open source" but names no license; the README states the Mozilla Public License 2.0 | https://code.ownai.com/ownAI/ownAI | read 2026-12-26
- No price list for credits found; the download page names $5.00 free bonus credits for new users and says small local models need no account and no cost (we found nothing more; not the same as "there is none") | https://ownai.com/en/download | read 2026-12-26
- Local models that understand images need "a one-time additional download", size not stated; no minimum RAM, disk or GPU published | https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0 | read 2026-12-26
- Desktop installers are about 22 to 132 MiB each (release asset sizes) | https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0 | read 2026-12-26
## 2. Known problems
- Issues page showed 0 open issues at read time | https://code.ownai.com/ownAI/ownAI/issues | read 2026-12-26
- v0.14.0 fixed a repeated tool-call loop in local models and HTTPS failures on macOS 27 (resolved items, not open ones) | release notes | read 2026-12-26
- iOS is listed in the README (App Store); the store listing was not opened, so the iOS version and date are unverified | README | read 2026-12-26
## 3. Reasons for care
- With ownAI Credits, prompts and responses pass through a LiteLLM proxy to the AI provider; with own key or local model they are not routed through ownAI's infrastructure | https://ownai.com/en/privacy | read 2026-12-26
- Account details, session cookies (token, IP, user agent), server logs, credit usage and cost records, feedback answers go to ownAI servers; checkout data goes to Stripe (manual invoice activation possible) | https://ownai.com/en/privacy | read 2026-12-26
- Optional sync: content encrypted on the device; servers hold ciphertext plus unencrypted metadata (counts, sizes, timestamps, device names, deletion records 90 days); lost passphrase cannot be recovered | https://ownai.com/en/privacy | read 2026-12-26
- README: "There is no telemetry" (maker statement, not checked) | https://code.ownai.com/ownAI/ownAI | read 2026-12-26
- Operator: Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Germany (legal notice and privacy policy) | https://ownai.com/en/legal | read 2026-12-26
## 4. Alternatives (and when each is better)
- OpenClaw (MIT agent framework), Goose (Apache-2.0, Linux Foundation), Hermes Desktop (MIT), Atomic Bot (PolyForm Noncommercial) | existing PromptQuorum reviews
## 5. What our page adds
- Data-flow differences between credits, own key and local model in one place, maker statements attributed
