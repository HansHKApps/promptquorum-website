# Dictus Desktop (read for /power-local-llm/dictus-desktop-review)

## 1. Not said up front
- Release 0.3.1 writes the transcribed text to its log at Info level; the file log level defaults to Debug | https://github.com/getdictus/dictus-desktop/issues/83 (project's own issue), checked against src-tauri/src/managers/transcription.rs and settings.rs at tag v0.3.1 | read 2026-12-25
- The fix (commit fae77fe4, merged 2026-11-24) is on main but in no release; latest release is v0.3.1 of 2026-11-19 | https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main | read 2026-12-25
- Speech models download from blob.handy.computer, which the project says it does not control | https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md | read 2026-12-25
- The binary is still named handy | https://github.com/getdictus/dictus-desktop#readme | read 2026-12-25

## 2. Known problems
- Windows installer not code-signed (SmartScreen warning); code signing request open (issue #38) | README | read 2026-12-25
- README: Whisper crashes on some Windows and Linux configurations; Wayland support partial | README | read 2026-12-25
- User report (open): Windows recording overlay appears but no microphone audio is captured | https://github.com/getdictus/dictus-desktop/issues/8 | read 2026-12-25

## 3. Reasons for care
- Microphone and accessibility permissions | README | read 2026-12-25
- Optional post-processing with a cloud provider sends transcribed text and prompt; off by default | docs/PRIVACY.md | read 2026-12-25
- Update check on app start, enabled by default | docs/PRIVACY.md | read 2026-12-25
- MIT licence; publisher PIVI Solutions, SARL, Paris | LICENSE; https://pivi.solutions/mentions-legales | read 2026-12-25

## 4. Alternatives (and when each is better)
- Handy: the upstream project Dictus is forked from
- OpenWhispr: meeting notes and an iPhone app
- VoiceTypr: paid one-time, Mac and Windows
- VoiceInk: paid one-time, Mac only

## 5. What our page adds
- The unreleased log fix, checked against the released source, plus requirements and data flow in one place
- 0.3.1 .dmg file is signed but not notarized (issue 61; fix merged 2026-12-14, after the release; app inside is notarized) | https://github.com/getdictus/dictus-desktop/issues/61 | read 2026-12-25
