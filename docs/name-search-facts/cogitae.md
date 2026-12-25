# Cogitae (read for /power-local-llm/cogitae-review)

## 1. Not said up front
- Local models run through MLX in-process, and "MLX requires Apple Silicon"; the app itself installs on Apple silicon and Intel Macs (macOS 14.6 or later) | https://cogitae.ai/documentation/ and https://cogitae.ai/ | read 2026-12-26
- Llama.cpp is supported as a local server; the onboarding text names Ollama (http://localhost:11434) as an example; LM Studio is not mentioned | https://cogitae.ai/documentation/ | read 2026-12-26
- The research tools (sherlock, caesar, academic_search, memory) and the AppleScript plugin need a paid license or active trial; Free covers 1 Mac, Paid covers up to 3 Macs for the current major version | https://cogitae.ai/ and https://cogitae.ai/eula/ | read 2026-12-26
- Remote access (the relay) is included during the trial and for 30 days after purchase, then $5 per month or $50 per year | https://cogitae.ai/ | read 2026-12-26
- Price: $25 one-time for the current major version (maker's price page text) | https://cogitae.ai/ | read 2026-12-26
## 2. Known problems
- The documentation does not say whether the app works fully offline, and does not say which features need a cloud provider (we found nothing; not the same as "there is none") | https://cogitae.ai/documentation/ | read 2026-12-26
- MLX and custom servers do not report token usage | https://cogitae.ai/documentation/ | read 2026-12-26
- Changelog 1.1.15 (2026-10-25): "Agents no longer pick a local model over your cloud models just because it is free" (a past fix, shows agents choose among models) | https://cogitae.ai/changelog/ | read 2026-12-26
- At read time the download page showed a "Preparing..." button and an empty "What's New" section | https://cogitae.ai/download/ | read 2026-12-26
## 3. Reasons for care
- Prompts, chat history and files you choose go to the cloud provider you configured; local models may keep data on your own hardware (privacy policy, last updated 2026-09-28) | https://cogitae.ai/privacy/ | read 2026-12-26
- The app calls BitArts for license checks, news and plugin updates, sending license key and hardware ID, not conversations or keys; the policy says there is no analytics, crash reporting or advertising code | https://cogitae.ai/privacy/ | read 2026-12-26
- Relay content is encrypted on the device and BitArts says it has no keys; in demo mode a BitArts server acts as the desktop end and can read what you send | https://cogitae.ai/privacy/ | read 2026-12-26
- The app can run scripts, files, ssh and AppleScript tools; Accessibility and Screen Recording permissions are requested as needed | https://cogitae.ai/documentation/ | read 2026-12-26
- Closed source: the EULA states it gives no right to access the source code; license is revocable, non-transferable | https://cogitae.ai/eula/ (last updated 2026-10-28) | read 2026-12-26
- Operator BitArts Ltd, Overland Park, Kansas, USA; EULA governed by Kansas law | https://cogitae.ai/privacy/ and https://cogitae.ai/eula/ | read 2026-12-26
## 4. Alternatives (and when each is better)
- BoltAI (Mac chat client), Msty (Mac, Windows, Linux client with local runtime), Osaurus (MIT, local-first Mac and Windows app) | existing PromptQuorum reviews
## 5. What our page adds
- Local-versus-cloud split, Apple silicon limit for MLX, price and license limits in one place, maker statements attributed
