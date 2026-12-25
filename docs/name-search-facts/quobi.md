# Quobi (read for /power-local-llm/quobi-review)

## 1. Not said up front
- The v0.3.1 release notes say the Linux AppImage needs glibc 2.44 or newer ("today means a current rolling-release distro such as Arch"); the README says 2.39+ | https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1 | read 2026-12-26
- v0.3.1 and v0.3.0 are Linux-only; the Windows installer remains v0.2.0 (published 2026-10-01) | https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1 | read 2026-12-26
- Android is "coming soon"; no Mac build is listed | https://www.quobi.ai | read 2026-12-26
- No minimum RAM and no model download size published; models download on first run; AppImage about 187 MiB, Windows installer about 55 MiB | release asset sizes | read 2026-12-26
- A commercial license for closed-source use is mentioned in the README (no price found) | https://github.com/Quobi-AI/Quobi | read 2026-12-26
## 2. Known problems
- Website says speech-to-text uses Whisper; README and release notes say NVIDIA Parakeet (conflict between maker sources) | quobi.ai vs README | read 2026-12-26
- 1 open GitHub issue at read time (#3, 2026-12-07, titled "sus"; content not read, a user report) | https://github.com/Quobi-AI/Quobi/issues | read 2026-12-26
- Wayland hotkeys need membership of the `input` group for the evdev backend | v0.3.1 release notes | read 2026-12-26
## 3. Reasons for care
- Optional developer API on Linux lets other apps on the network send audio or text to Quobi | README | read 2026-12-26
- Optional cloud transcription is off by default; with your own key the audio of that request goes to the chosen provider | https://www.quobi.ai/privacy | read 2026-12-26
- Website host keeps standard server logs; GitHub and Hugging Face downloads may be logged by them | https://www.quobi.ai/privacy | read 2026-12-26
- Operator named only "Quobi", contact privacy@quobi.ai; no entity, address or country | https://www.quobi.ai/privacy | read 2026-12-26
## 4. Alternatives (and when each is better)
- Handy (MIT, Mac/Windows/Linux), Whispering (AGPL-3.0), VoiceTypr (Mac/Windows, one-time paid), HoldSpeak (Mac only, MIT) | existing PromptQuorum reviews
## 5. What our page adds
- Platform limits and the conflicting model statements in one place, maker claims attributed
