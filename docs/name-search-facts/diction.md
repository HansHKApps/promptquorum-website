# Diction (read for /power-local-llm/diction-review)

## 1. Not said up front
- The text for Writing Tools goes to Diction Cloud (and on to its AI provider Groq, Inc.) when your own server has no AI model and Writing Tools is switched on; Groq may keep it up to 30 days to investigate abuse or reliability problems | https://diction.one/privacy | read 2026-12-25
- The default pairing mode accepts requests without a key; on an internet-reachable host set DICTION_GATEWAY_AUTH to required, because the QR code in the log is a working key | https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md | read 2026-12-25
- Needs an iPhone on iOS 17+; server needs Docker, about 3 GB free memory and 2 GB disk, no GPU | https://github.com/DictionLabs/Diction#readme | read 2026-12-25
## 2. Known problems
- Open issues read on 2026-12-25: five, four of them feature requests (custom models, layout shortcut, regex replacement rules, offline Polish cleanup); one about upstream image digests (#30) | https://github.com/DictionLabs/Diction/issues | read 2026-12-25 (user reports, not verified)
- No source repository for the iPhone app found; the repo says it is "the part you run yourself" | README | read 2026-12-25
- Live text needs a recent gateway and app (docs/live-text.md) | read 2026-12-25
## 3. Reasons for care
- Keyboard asks for Full Access; policy says it is needed for the network (voice in My server / Cloud modes) and settings sharing, typing is not sent | https://diction.one/privacy | read 2026-12-25
- Diagnostics: errors and diagnostics (app/iOS version, device model, language, usage) are sent when enabled; can be turned off in the Support screen | https://diction.one/privacy | read 2026-12-25
- README says audio is kept encrypted on the way, example address is http://; mechanism not checked | README | read 2026-12-25
- Raccoon cleanup model: free for personal, non-commercial use | README | read 2026-12-25
- Operator: Diction Labs, trading name of an individual based in the UK; terms governed by laws of England and Wales | https://diction.one/privacy , https://diction.one/terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- FUTO Voice Input: Android phones, processing on device per its maker
- VoiceTypr: desktop dictation on Mac/Windows with local models
- faster-whisper: a Whisper engine for developers, no keyboard
## 5. What our page adds
- Separates what stays on your server (audio) from what can still leave (Writing Tools text), lists the pairing default and diagnostics switch in one place, 9 languages
