# Arara Voice (read for /power-local-llm/arara-voice-review)

## 1. Not said up front
- The speech language is forced to Portuguese ("Forçar language=pt") because automatic detection errs on short audio; the product is built around Brazilian Portuguese | https://github.com/davimatosms/Arara-voice/blob/main/DECISOES.md | read 2026-12-25
- Windows and Linux builds run the speech model on the CPU only; the GPU option was hidden (#145); on Mac, GPU (Metal) is used with a crash guard and defaults to CPU on M1 | DECISOES.md | read 2026-12-25
- Mac and Linux builds are labelled BETA; Windows is the stable build | https://arara-voice.vercel.app | read 2026-12-25
- Site and README are in Portuguese; the README has a short English summary | https://github.com/davimatosms/Arara-voice | read 2026-12-25
- Models: base 148 MB, small, large-v3-turbo (default, q8_0 about 874 MB), and a "Rapido" Parakeet TDT 0.6B v3 model (about 670 MB, CPU, 2-3 GB memory while loaded), downloaded on first use | README; DECISOES.md | read 2026-12-25
## 2. Known problems
- Windows SmartScreen may warn; README says the installer has no code signature yet, while the code-signing policy page says Windows files are signed with a SignPath Foundation certificate (we could not reconcile the two) | README; https://arara-voice.vercel.app/politica.html | read 2026-12-25
- Mac .dmg is not Apple-signed or notarized; first launch blocked until approved in System Settings | README; politica.html | read 2026-12-25
- CPUs without AVX2 (e.g. 2nd/3rd gen Core i7) crashed the default engine; v0.7.0 adds a generic fallback; open issues #139 and #106 relate | https://github.com/davimatosms/Arara-voice/releases/tag/v0.7.0 ; issues | read 2026-12-25
- Linux on Wayland has no global hotkey; a system shortcut running the AppImage with --alternar is needed; hold-to-talk does not work on Wayland | https://github.com/davimatosms/Arara-voice/blob/main/docs/linux.md | read 2026-12-25
- Hold-a-key to talk (CapsLock) is Windows-only | v0.7.0 notes; DECISOES.md | read 2026-12-25
## 3. Reasons for care
- Network use per README/policy: model download from Hugging Face and an update check against the site (can be turned off); no telemetry; audio stays in memory; history stored unencrypted in the user folder; the website uses Vercel Web Analytics and Google Fonts | README; politica.html | read 2026-12-25
- Maker is an individual GitHub user; no company, address or country named | politica.html; site | read 2026-12-25
- Third-party licences include JNativeHook (LGPL-3.0) and the Parakeet model (CC-BY-4.0) | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Handy (cross-platform, free, Whisper or Parakeet); VoiceTypr (Mac/Windows, paid one-time); Open Wispr (Mac only)
## 5. What our page adds
- Language and CPU limits in plain words, platform status, signature conflict, neutral comparison with reviewed dictation apps.
