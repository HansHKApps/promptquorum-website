# TuxTalk (read for /power-local-llm/tuxtalk-review)

## 1. Not said up front
- First run asks for the admin password once to set up the hotkey helper (a small system service, the only part that reads the keyboard) and the typing permission; without systemd it uses the input group and needs a restart | https://tuxtalk.app/install.html | read 2026-12-26
- The helper passes on F-keys, Esc, Pause, Scroll Lock, Right Ctrl, Right Alt and shortcuts with Ctrl, Left Alt or Super, never letters or numbers you type; one exception: if a keyboard option makes Left Alt, Super or Right Ctrl your AltGr key, a program could ask which of those characters you typed | https://tuxtalk.app/privacy.html | read 2026-12-26
- 64-bit PCs only (x86_64 packages); no Flatpak yet (poll) | https://tuxtalk.app/install.html | read 2026-12-26
- Models are downloaded on first use: Parakeet from TuxTalk's own GitHub releases, Whisper and the optional AI model from Hugging Face; update check once a day asks GitHub (can be turned off) | https://tuxtalk.app/privacy.html | read 2026-12-26
- Parakeet covers English plus 24 European languages; Chinese, Japanese, Korean, Arabic and other non-European languages need Whisper | https://github.com/ronb1964/TuxTalk (README) | read 2026-12-26
- Optional AI corrections: Qwen3.5-4B, one-time 2.8 GB download, about 3 GB memory while on; smaller 1.1 GB model on computers with less than 12 GB, which the README says makes more mistakes when it rewrites; off until turned on | README, privacy page | read 2026-12-26
- On Wayland the default is paste via clipboard; clipboard history that does not honour the privacy mark (Clipboard Indicator) keeps the text; Keystroke Typing (No Clipboard) avoids it | https://tuxtalk.app/privacy.html | read 2026-12-26

## 2. Known problems
- Open issue #84 (2026-12-23, user report, Arch/XFCE/X11, v0.29.0): "Error opening InputStream", microphone device unavailable during translation; restart needed | https://github.com/ronb1964/TuxTalk/issues/84 | read 2026-12-26
- 0.29.0 release notes: on openSUSE, updating from 0.27 or earlier with Download & Install stops once with "public key is not available"; fix with sudo rpm --import https://tuxtalk.app/rpm/RPM-GPG-KEY-tuxtalk | https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0 | read 2026-12-26
- Fast release cadence: 0.14.0 on 2026-10-04 to 0.29.0 on 2026-12-22 (GitHub releases API) | read 2026-12-26
- Transcribe a File: maker says subtitle timing can be a second or two off | https://tuxtalk.app/features.html | read 2026-12-26
- Labs features (voice editing, click by voice, mouse grid) are off until turned on; maker calls them not finished | features page | read 2026-12-26
- Spanish and French voice commands are a first try per the maker | features page | read 2026-12-26

## 3. Reasons for care
- Keyboard-reading system service with admin rights at setup (see 1) | install + privacy pages | read 2026-12-26
- Accessibility switch is turned on (after asking) for fit-to-sentence and click-by-voice; text around the cursor is read, kept in memory only | privacy page | read 2026-12-26
- Maker is a single person who says he is not a programmer (about page); no company address, impressum or country in privacy page, so no HQ flag | https://tuxtalk.app/about.html | read 2026-12-26
- Maker-written comparison pages are by the maker of TuxTalk (his own statement) | linux-dictation-apps page | read 2026-12-26

## 4. Alternatives (and when each is better)
- Handy (also Windows/Mac), Whispering (Mac/Windows/Linux, cloud optional), Vocalinux (Linux, several engines, AGPL), VoiceTypr (Mac/Windows, paid) - our own reviews

## 5. What our page adds
- The setup permission and keyboard-helper facts, language limits of the default model, and an alternative table in one place, with no hands-on testing.
