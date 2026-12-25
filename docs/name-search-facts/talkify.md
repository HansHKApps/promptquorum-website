# Talkify (read for /power-local-llm/talkify-review)

## 1. Not said up front
- The website says Talkify makes no network requests; the README says it makes a daily update check and downloads a speech model once when the user taps Download | https://usetalkify.app , https://github.com/tornikegomareli/Talkify | read 2026-12-25
- v1.1.0 adds optional Whisper large-v3-turbo (649 MB, English, macOS 26.7+, no live draft); the website still says it carries no speech model | https://github.com/tornikegomareli/Talkify/releases | read 2026-12-25
- Dictated text passes through the clipboard for up to about half a second | README, Privacy | read 2026-12-25

## 2. Known problems (user reports, open on 2026-12-25)
- macOS 27: successive dictations paste clipboard contents | https://github.com/tornikegomareli/Talkify/issues/133 | read 2026-12-25
- Dictating every few seconds leaves the app not responding | https://github.com/tornikegomareli/Talkify/issues/142 | read 2026-12-25

## 3. Reasons for care
- Needs Microphone, Speech Recognition, Accessibility and Input Monitoring | usetalkify.app | read 2026-12-25
- macOS 26 on Apple Silicon only | README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Yap (free MIT, macOS 26), FluidVoice (free GPL-3.0 Mac), VoiceInk (paid, more model choice) | our directory entries | read 2026-12-25

## 5. What our page adds
- The website/README difference on network use, the clipboard window and open user reports in one place.
