# HeyNixi (read for /power-local-llm/heynixi-review)

Read 2026-12-28. No hands-on test. Maker contact: Abrar Habib, Blackwood Research, Toronto (email to owner 2026-12-28).

## 1. Not said up front
- Home page says "free voice assistant for Windows and Mac" but its only download button is "Get the Windows beta"; the Mac is mentioned on the privacy page as an upcoming "Mac release". | https://heynixi.app and https://heynixi.app/privacy | read 2026-12-28
- The Mac beta (Apple silicon, M1 or later, heynixi-mac.dmg, 1.46 GB) exists only as a GitHub release asset and in the v0.6.4 notes. | https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4 | read 2026-12-28
- Windows installer is about 679 MB; blog says models are inside the installer, "about 1.3 GB". | GitHub API asset size; https://heynixi.app/blog/why-nixi-runs-on-your-pc | read 2026-12-28
- Requirements (Windows): 64-bit Windows 10 or 11, microphone, about 4 GB free, 8 GB RAM recommended, GPU optional. | https://heynixi.app | read 2026-12-28

## 2. Known problems
- Beta installers are not code-signed (Windows SmartScreen "Windows protected your PC" -> More info -> Run anyway; Mac -> System Settings > Privacy & Security > Open Anyway). | v0.6.4 release notes | read 2026-12-28
- v0.6.3 notes listed a known problem: pasted keys for OpenRouter, Gemini, Grok, DeepSeek, FreeLLMAPI did not reach the agent (fixed for beta 3 per the notes). v0.6.4 notes do not repeat it. | v0.6.3 notes | read 2026-12-28
- Site says it "cannot operate every app or understand every request". | https://heynixi.app | read 2026-12-28
- Agent features are listed under "New on Windows" in the 0.6.4 notes; the Mac section only covers install. | v0.6.4 notes | read 2026-12-28

## 3. Reasons for care
- Daily check-in to heynixi.app is always on per the privacy page (version, system, first-check flags; no ID). | https://heynixi.app/privacy (updated 2026-11-26) | read 2026-12-28
- Agent can use an online brain (ChatGPT, Claude, own server) if the user chooses; then data goes to that service. | v0.6.4 notes | read 2026-12-28
- Closed source stated by the maker (email 2026-12-28); the GitHub repo only hosts releases; no licence or terms page (/terms is 404). | maker email; repo | read 2026-12-28
- Privacy page: audio, transcripts, screenshots and history never uploaded to Nixi; crash reports only on Send; web search via DuckDuckGo and lyrics via LRCLIB on request. | privacy page | read 2026-12-28

## 4. Alternatives
- VoiceInk (Mac, open source GPL-3.0 source), Open Wispr (Mac, MIT), Weesper Neon Flow (Mac and Windows, paid after trial), Superwhisper (all platforms, freemium). Tiles in src/lib/power-local-llm/apps.

## 5. What our page adds
- Reconciles home page vs GitHub on Mac, lists unsigned-installer steps, privacy data flow, same-category comparison.
