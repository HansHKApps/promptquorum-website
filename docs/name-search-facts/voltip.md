# Voltip (read for /power-local-llm/voltip-review)

## 1. Not said up front
- Default dictation is NOT local: release packages use the built-in recognition service run by the Voltip project (Qwen3-ASR 1.7B); recordings are sent to it. Local models (Qwen3-ASR 0.6B and 1.7B, SenseVoice Small, Paraformer, MedASR; about 128 MB to 1.7 GB, one-time download) are optional | https://voltip.firlab.app/ ; https://github.com/sunerpy/voltip | read 2026-12-25
- Built-in speech recognition is free and needs no key but each device has a daily limit; the built-in AI polish closes on 15 January 2027, after which polish, translation and the assistant need your own AI service (Groq free key recommended) or a local Ollama | https://voltip.firlab.app/ ; README | read 2026-12-25
- Release packages include the default service; source builds have no default service | README | read 2026-12-25
## 2. Known problems
- Windows installer is not code-signed (SmartScreen warns); macOS .dmg is self-signed and not notarized | README | read 2026-12-25
- Pure Wayland has no global hotkey; bind compositor shortcuts to `voltip-desktop --toggle` | README | read 2026-12-25
- No iOS app yet ("planned for a later release"); Windows on ARM and Linux on ARM not planned | https://voltip.firlab.app/ | read 2026-12-25
- Release 0.4.0 exists only as an open pull request; latest published GitHub release read is v0.3.3 (2026-12-03) | https://github.com/sunerpy/voltip/releases | read 2026-12-25
## 3. Reasons for care
- Built-in service request log (time, IP, success) kept 30 days; the server keeps no recordings or text, per the privacy page | https://voltip.firlab.app/privacy | read 2026-12-25
- Provider keys stored in the OS keychain; own provider receives the recording directly | README ; site | read 2026-12-25
- Operator named only as "the Voltip project"; no company, address or country | privacy page | read 2026-12-25
- Licence AGPL-3.0-or-later (0.0.20 and earlier Apache 2.0); MedASR needs Google HAI-DEF terms, own dictation only | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Handy (desktop, local only), VoiceTypr (Windows/Mac, paid one-time), Whisperian (Android keyboard)
## 5. What our page adds
- Plain statement that the default path is cloud, the 15 January 2027 change, signing status, and a neutral comparison with reviewed dictation apps.
