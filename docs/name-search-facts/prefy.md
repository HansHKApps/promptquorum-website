# Prefy (read for /power-local-llm/prefy-review)

All sources read 2026-12-25. PromptQuorum has not installed or tested Prefy.

## 1. Not said up front
- Closed, invite-only beta; "Public prices for managed AI, the EU cloud computer, and Teams will appear when beta ends"; you can already download and try it | https://prefy.com/pricing | read 2026-12-25
- Prefy Starter: 100 starter messages (20 right away, 80 after email sign-in) | https://prefy.com/download/windows (FAQ) | read 2026-12-25
- macOS app: Apple Silicon (M1+) only, .pkg, macOS 12+; Intel Macs are told to use the web app at cloud.prefy.com | https://prefy.com/download/macos | read 2026-12-25
- The GitHub README for Prefy-ai/prefy says the macOS app covers "Apple Silicon & Intel"; the download page says Apple Silicon only (the maker's own two pages differ) | https://github.com/Prefy-ai/prefy/blob/main/README.md vs https://prefy.com/download/macos | read 2026-12-25
- iPhone: a web app (PWA via Safari "Add to Home Screen"), iOS 17+; a native TestFlight / App Store build is "in active pipeline" | https://prefy.com/download/ios | read 2026-12-25
- Android: signed APK (com.prefy.app, Android 11+) or the Chrome web app | https://prefy.com/download/android | read 2026-12-25

## 2. Known problems
- No user reports or issue tracker read; the GitHub org was created 2026-12-16 and its repos have 0 stars | https://api.github.com/orgs/Prefy-ai | read 2026-12-25 (we found nothing else, which is not proof there is nothing)
- Windows "Bridge" cross-platform control is "currently in preview" | https://prefy.com/download/windows | read 2026-12-25
- Privacy policy (effective 2026-12-22) describes a "Prefy iOS mobile app" while the iOS page offers a web app and a coming TestFlight build | https://prefy.com/privacy vs https://prefy.com/download/ios | read 2026-12-25

## 3. Reasons for care
- It is a hosted workspace: sign-in with passkey or email; the account, memory, connectors and approvals sync across devices; the privacy policy says prompts are routed to the AI provider you chose | https://prefy.com/download/macos, https://prefy.com/privacy | read 2026-12-25
- Whether a prompt to a local Ollama model passes through Prefy's own servers is not stated on the pages read (the Ollama guide says local models use "the exact same Prefy workspace memory, connectors, and approval gates") | https://prefy.com/guides/local-llms-with-ollama | read 2026-12-25
- Prefy Local app sends chip type, OS, RAM, language, time zone, app version and a random install ID after the welcome screen (can be switched off) | https://prefy.com/privacy | read 2026-12-25
- Prefy Bridge (optional Mac companion) can control the Mac; the maker lists a Privacy Mask for password and payment fields, a 9 ms Human Takeover lock and an audit log (maker claims, not verified) | https://prefy.com/changelog | read 2026-12-25
- Licence: the MIT licence belongs to the reference repo Prefy-ai/prefy (README, AGENTS.md, data), not to the app; no app licence text was found | https://github.com/Prefy-ai/prefy | read 2026-12-25
- Operator: Dear Innovations OÜ, Estonia; terms governed by Estonian law | https://prefy.com/terms | read 2026-12-25

## 4. Alternatives (and when each is better)
- AionUi: open source (Apache-2.0), desktop agent app for local or cloud models, no invite needed | /power-local-llm/aionui-review
- Skales: agent app for desktop and phone with Ollama and LM Studio | /power-local-llm/skales-review
- OpenClaw: self-hosted personal agent for people who want to run everything themselves | /power-local-llm/openclaw-review

## 5. What our page adds
- One place for the beta status, the Apple Silicon limit, the licence confusion (MIT reference repo vs proprietary app) and the open data-flow question for local models.
