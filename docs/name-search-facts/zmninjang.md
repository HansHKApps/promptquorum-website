# zmNinjaNg (read for /power-local-llm/zmninjang-review)

## 1. Not said up front
- iPhone app is a paid App Store app: US $4.99, DE/FR/ES 5,99 EUR, JP 800 JPY, BR R$ 29,90, KR 7,700 KRW; the project site states no price; GitHub Releases carry the desktop and Android builds | https://apps.apple.com/us/app/id6759469535 (and /de /fr /es /jp /br /kr) | read 2026-12-25
- App needs a self-hosted ZoneMinder server, connects directly, no cloud service or subscription | App Store listing | read 2026-12-25
- Ninjii backends: Ollama server, Gemini Nano via AICore, Apple Intelligence (iPhone 15 Pro+, iOS 26), downloaded model (Llama 3.2 3B ~2264 MB, Qwen3 4B ~3432 MB on desktop/web via WebGPU; Qwen3 4B Instruct on iPhone/iPad with ~6 GB RAM); nothing goes to a server operated by zmNinjaNg or any AI company | https://github.com/ZoneMinder/zmNinjaNg/blob/main/docs/user-guide/assistant.md | read 2026-12-25
## 2. Known problems
- Release notes: personal software with no official support; binaries provided for convenience, building from source preferred; Windows build unsigned (SmartScreen); macOS build Apple Silicon | https://github.com/ZoneMinder/zmNinjaNg/releases/tag/zmNinjaNg-2.11.0 | read 2026-12-25
- README: maintainer does not plan to support it with urgency; ZoneMinder plans limited support; push needs zmesNg | README | read 2026-12-25
- Docs: on-device model can crash the app if memory is short; Ninjii not offered on iPhones whose App Store account is set to mainland China | assistant.md | read 2026-12-25
## 3. Reasons for care
- Push notifications register a device token with Google Firebase Cloud Messaging | PRIVACY_POLICY.md (last updated 2026-03-08) | read 2026-12-25
- Policy: no data to the developer, no analytics/advertising/tracking SDKs | PRIVACY_POLICY.md | read 2026-12-25
- Camera footage can show people (rules vary); a user pointing Ninjii at an Ollama server they do not control sends questions there | assistant.md
## 4. Alternatives (and when each is better)
- ZoneMinder (the server), Frigate (detection-centred), Scrypted (smart-home platform) | our own reviews
## 5. What our page adds
- Price split by channel, where the assistant runs, support level; stated as not tested. Google Play price not read.
