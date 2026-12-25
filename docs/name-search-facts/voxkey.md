# VoxKey (read for /power-local-llm/voxkey-review)

## 1. Not said up front
- The optional grammar model is restricted to noncommercial purposes; the MIT licence does not cover it (the website states it mid-page, not in title or first screen) | https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md | read 2026-12-25
- Optional cleanup is English only, off by default, up to 2.03 GB | https://voxkey.rodrigouroz.com | read 2026-12-25
- Speech model package sizes 594 MB to 1.62 GB (maintainer's test notes) | https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md | read 2026-12-25

## 2. Known problems
- Intermittent Right Command activation failure unresolved; fresh install, microphone matrix, VoiceOver, Sparkle update not re-checked | https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md | read 2026-12-25

## 3. Reasons for care
- Needs Microphone and Accessibility access | https://github.com/rodrigouroz/VoxKey | read 2026-12-25
- Speech-model downloads not yet pinned by a shipped authenticated manifest | https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- FluidVoice: optional local cleanup plus optional cloud providers | /power-local-llm/fluidvoice-review
- open-wispr: Homebrew install, whisper.cpp | /power-local-llm/open-wispr-review
- Yap: Apple's on-device speech models | /power-local-llm/yap-dictation-review

## 5. What our page adds
- Licence limit of the optional model, open issues and a short comparison in one place.
