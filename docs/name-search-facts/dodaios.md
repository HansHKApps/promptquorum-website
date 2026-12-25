# Dodaios (read for /power-local-llm/dodaios-review)

## 1. Not said up front
- The home page leads with "free and open source", "no account", bring-your-own plans; the architecture page says a new chat opens in Bypass permissions mode where nothing pauses to ask (block-tier rules and outbound secret checks still apply); Ask before acting, Auto-accept edits and Always ask add approval cards; four hard limits (moving money, credentials, permanent deletion, first contact) always wait | https://dodaios.ai/architecture/ and https://dodaios.ai/faq/ | read 2026-12-25
- Windows installer is not code-signed (SignPath application pending); macOS DMGs are not signed with an Apple Developer ID and not notarized, macOS refuses first launch ("damaged") | https://dodaios.ai/code-signing/ , https://dodaios.ai/macos-first-launch/ | read 2026-12-25

## 2. Known problems
- Most of the 17 plugins carry a Preview badge until live checks are recorded; Windows 11 holds the recorded live sign-off | https://dodaios.ai/compare/ | read 2026-12-25
- Phone access is a web app served by the desktop or dodaios serve, not a store app; no Word/PowerPoint/Excel import or export | https://dodaios.ai/compare/ | read 2026-12-25
- Site pages still cite v7.1.0 counts while the latest release is v7.3.1 | https://dodaios.ai/faq/ ; https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1 | read 2026-12-25
- Renamed from Personal Jarvis in October 2026; legacy hostname token.personaljarvis.ai kept for OAuth | https://dodaios.ai/renamed/ , architecture page | read 2026-12-25

## 3. Reasons for care
- Quick install pipes install.sh / install.ps1 from raw.githubusercontent.com into the shell; releases also carry installers, checksums and signatures | https://dodaios.ai/ | read 2026-12-25
- Data: chats, Markdown memory, docs, settings are local files; prompt context goes to the chosen remote model provider; OAuth token broker token.personaljarvis.ai (Cloudflare) for Google, Slack, Figma sign-in; update check against GitHub Releases; "zero telemetry, analytics or crash-reporting uploads" | https://dodaios.ai/architecture/ | read 2026-12-25
- Coding agents are started through each tool's official CLI, user signs in; "your use of each provider follows that provider's own terms" (not account pooling) | https://dodaios.ai/faq/ | read 2026-12-25
- Operator: private person at a German address (imprint, privacy policy controller); footer credits "the Dodaios contributors" | https://dodaios.ai/imprint/ , https://dodaios.ai/privacy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Emdash: code-only multi-agent workspace | /power-local-llm/emdash-review
- OpenCode: terminal coding agent | /power-local-llm/opencode-review
- Cline: editor-based coding agent | /power-local-llm/cline-review

## 5. What our page adds
- The default permission mode, signing status and data flow in one place, with three reviewed alternatives. No testing claim; no prices (free app).
- Freshness: GitHub Release v7.3.1 published 2026-12-21 (https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1); commits to main 2026-12-25; stale warning off. HQ: Germany.
