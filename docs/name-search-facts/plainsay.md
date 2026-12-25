# Plainsay (read for /power-local-llm/plainsay-review)

## 1. Not said up front
- The 16 MB DMG holds the app only; recommended multilingual models are separate one-time downloads of about 475 to 632 MB, English-only options start at about 150 MB; default Parakeet Ultra is 632.2 MB, Cohere Transcribe 2.0 Full is 4.26 GB. | https://github.com/conrader/plainsay#install and #speech-model-benchmarks | read 2026-12-25
- Needs macOS 14 or newer and an Apple-silicon Mac; the website lists no RAM figure and no dictation-language list beyond a Polish benchmark. | https://plainsay.app | read 2026-12-25
- Voice Edit and broader AI rewrites need the user's own provider (Gemini, Anthropic, OpenAI, OpenRouter or compatible); a Cloud subscription alone does not enable them. | https://github.com/conrader/plainsay#voice-edit | read 2026-12-25
- Dictation only, no audio file import; README points to MacWhisper for recordings. | https://github.com/conrader/plainsay#how-it-compares | read 2026-12-25

## 2. Known problems
- Some fields do not support reliable insertion or selection replacement (website); compatibility notes come from one MacBook Air (M4), macOS 26.6.2, Plainsay 0.2.34. | https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md | read 2026-12-25
- Intel unclear: site and README say Apple silicon, README also recommends Whisper Large v3 Turbo "on Intel". | https://github.com/conrader/plainsay | read 2026-12-25
- README says it has not checked whether the speech libraries make network calls while transcribing beyond Plainsay's own code. | https://github.com/conrader/plainsay#private-next-dictation | read 2026-12-25

## 3. Reasons for care
- Permissions: Microphone, Accessibility, Input Monitoring (maker says Input Monitoring only detects the shortcut). | https://github.com/conrader/plainsay#first-dictation | read 2026-12-25
- Local mode still contacts api.plainsay.app for update checks (can be disabled) and for the model download; hosted Polishing, Cloud and own providers send audio/text off the Mac. | https://github.com/conrader/plainsay#what-leaves-your-mac | read 2026-12-25
- Cloud audio goes to a Plainsay-operated node or deAPI; Cloud Polishing forwards text through OpenRouter to a Gemini endpoint; Cloud database stores no audio or transcript text (privacy policy, last updated 7 December 2026). | https://plainsay.app/privacy/ | read 2026-12-25
- Usage statistics are off by default (README, privacy policy). | https://plainsay.app/privacy/ | read 2026-12-25
- Maker: DMT sp. z o.o., ul. Budowlanych 1A, 62-081 Baranowo, Poland, KRS 0000836521; Polish law governs the terms. | https://plainsay.app/terms/ | read 2026-12-25
- Price: Cloud US$4/month incl. VAT, 900 transcription minutes per rolling 30 days, 10-minute limit per request. | https://plainsay.app/terms/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- VoiceInk, Superwhisper, MacWhisper (PromptQuorum reviews); MacWhisper when audio files must be transcribed, Superwhisper when Windows/iPhone/Android are needed. | README comparison table | read 2026-12-25

## 5. What our page adds
- Download size of app plus model, permissions and data-flow table in one place, in 9 languages; no testing claimed.
