# TRex (read for /power-local-llm/trex-review)

## 1. Not said up front
- Since 2.1.0, LLM OCR with automatic language detection sends images to the provider; earlier versions silently used Apple Vision | https://github.com/amebalabs/TRex/releases/tag/v2.1.0 | read 2026-12-25
- LLM OCR is off by default | https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift | read 2026-12-25
## 2. Known problems
- Mac App Store listed 2.0.0 while GitHub had 2.1.0 | https://apps.apple.com/us/app/trex-easy-ocr/id1554515538 | read 2026-12-25
- Official page says macOS 11+; release notes/README say 14+, App Store 14.6 | https://ameba.co/trex | read 2026-12-25
- Open user reports: #115 slow processing, #110 crosshair on one screen | https://github.com/amebalabs/TRex/issues | read 2026-12-25
## 3. Reasons for care
- Screen Recording permission | https://ameba.co/trex | read 2026-12-25
- Automatic update checks in the GitHub build (SUEnableAutomaticChecks) | https://github.com/amebalabs/TRex/blob/main/TRex/Resources/Info.plist | read 2026-12-25
## 4. Alternatives (and when each is better)
- eSearch (cross-platform), Easydict (translation), Text Grab (Windows) | PromptQuorum reviews | 2026-12-25
## 5. What our page adds
- The 2.1.0 data-flow change, store version lag, correct macOS requirement.
