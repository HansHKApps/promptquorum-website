# FlyMD (read for /power-local-llm/flymd-review)

## 1. Not said up front
- The AI assistant defaults to a free mode that sends requests to a proxy on flymd.llingfei.com. | https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js | read 2026-12-25
- The website says SiliconFlow provides the free AI service. | https://flymd.llingfei.com/ | read 2026-12-25
- The AI assistant extension is installed from GitHub after start-up unless the user removed it (the README says it installs silently). | https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts | read 2026-12-25
- PDF page quotas are sold: 3 CNY/100, 5/200, 12/500 pages. | https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js | read 2026-12-25

## 2. Known problems
- macOS build is not notarised by Apple. | https://github.com/flyhunterl/flymd/blob/main/README.en.md | read 2026-12-25
- A Linux X11 start-up crash was fixed on 2026-12-04; the AppImage asset was replaced the same day. | https://github.com/flyhunterl/flymd/commits/main | read 2026-12-25
- Newest Android beta found is 0.1.6 (January 2026). | https://github.com/flyhunterl/flymd/releases?q=android | read 2026-12-25

## 3. Reasons for care
- README says "zero background network", but the code fetches announcements.json and checks GitHub for updates after start-up. | https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts | read 2026-12-25
- No privacy policy or impressum on the website (404). We found none. | https://flymd.llingfei.com/ | read 2026-12-25
- Local model servers (Ollama, LM Studio) not mentioned in README or searched code. | https://github.com/flyhunterl/flymd | read 2026-12-25
- Donation page speaks of free use for non-profit purposes; LICENSE is GPL-3.0. | https://flymd.llingfei.com/donate.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- NoteGen: when you want documented Ollama / LM Studio support. | PromptQuorum review and tile | read 2026-12-25
- QOwnNotes: plain-text notes with opt-in AI including local models. | PromptQuorum review and tile | read 2026-12-25
- Tolaria, SilverBullet: Git-backed vault; optional local semantic search. | PromptQuorum reviews and tiles | read 2026-12-25

## 5. What our page adds
- The route text takes in each AI mode, taken from the source code, and which extensions cost money.
