# AudioScript (read for /power-local-llm/audioscript-review)

## 1. Not said up front
- Installers are not signed: macOS may report "damaged" until the quarantine flag is removed; Windows SmartScreen / Smart App Control may block. | https://audioscript.looplooptech.com/#faq | read 2026-12-25
- Only Chinese and English (OPUS-MT) translate without extra downloads; NLLB-200 is non-commercial. | https://audioscript.looplooptech.com/llms.txt | read 2026-12-25
- Anonymous Aptabase analytics and Sentry crash reports are on unless switched off (General, Privacy). | https://github.com/niyongsheng/AudioScript#privacy | read 2026-12-25
## 2. Known problems
- User report: per-app capture of Microsoft Teams failed on Windows 11; the reporter later said system-audio capture worked (issue open). | https://github.com/niyongsheng/AudioScript/issues/17 | read 2026-12-25
- No Intel Mac build; overlay does not stay on top under GNOME Wayland without GDK_BACKEND=x11. | https://audioscript.looplooptech.com/#faq | read 2026-12-25
## 3. Reasons for care
- FAQ suggests turning Smart App Control off (system-wide). Meeting mode records audio; consent rules depend on where you are (general caution). | https://audioscript.looplooptech.com/#faq | read 2026-12-25
## 4. Alternatives (and when each is better)
- Buzz (files and subtitle export), Meetily (meeting summaries), Vibe (file transcription with more model families). | PromptQuorum tiles | read 2026-12-25
## 5. What our page adds
- Platform limits, model sizes, network connections and unsigned-installer steps in one place. No testing claimed.

## Freshness
- Release v0.8.0 2026-12-18; newest default-branch commit 2026-12-21 (audio capture fix). | https://github.com/niyongsheng/AudioScript/commits/main | read 2026-12-25
