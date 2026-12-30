# HeyNixi (read for /power-local-llm/heynixi-review)

Read 2026-12-28, corrected 2026-12-30 after the maker's reply (Abrar Habib, Blackwood Research, Toronto). No hands-on test.

## 0. Corrections from the maker, 2026-12-30 (applied)
- Mac download: heynixi.app DOES offer it. On a Mac the button says "Download for Mac"; on Windows click Download, then "Need it for a Mac?". The plain-text home page only mentioned Windows (why we missed it); the maker is fixing that. Static HTML of the home page re-fetched 2026-12-30 shows no Mac button (JS-rendered), so this is attributed to the maker, not verified by us. | maker email 2026-12-30
- Licence: a licence agreement exists at https://heynixi.app/eula (personal, non-exclusive, free licence; no reverse engineering except LGPL Qt components; governed by Ontario, Canada). The app is still closed source. | https://heynixi.app/eula | read 2026-12-30
- Maker confirmed: daily check-in cannot be turned off; neither installer is signed yet. | maker email 2026-12-30
- Latest GitHub release still v0.6.4 (2026-12-17T02:06Z) on 2026-12-30; maker says 13 versions so far, first public one 2026-10-18, next 0.7 (meeting notes, voice app control, first Linux), 1.0 = signed installers + personalities/voices (maker notes, quoted on the page).

Sections 1 and 3 below are the 12-28 findings; the Mac-gap and no-licence lines in them are SUPERSEDED by this section.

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
