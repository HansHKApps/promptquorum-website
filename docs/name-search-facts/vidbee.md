# VidBee (read for /power-local-llm/vidbee-review)

## 1. Not said up front
- enableAnalytics defaults to true; desktop code loads Google Analytics (electron-ga4-telemetry) and GlitchTip behind it | https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts (source reading, not runtime) | read 2026-12-25
- AI prompts send transcript text to the chosen provider | https://vidbee.org/docs/ai-prompts/ | read 2026-12-25
- Download page showed 2.6.0 while latest release was 2.6.1 | https://vidbee.org/download/ | read 2026-12-25
## 2. Known problems
- macOS "file is damaged" needs xattr command | https://vidbee.org/docs/faq/ | read 2026-12-25
- Open issues, e.g. #107 (Windows Chrome cookie copy), #462 (stalled download) | GitHub issues | read 2026-12-25
## 3. Reasons for care
- Copyright and platform terms apply to downloads; transcript library marked experimental | terms, docs | read 2026-12-25
## 4. Alternatives (and when each is better)
- Rescript: edit video by transcript. SmartSub: subtitles. FunClip: clipping web UI. | site reviews | read 2026-12-25
## 5. What our page adds
- Analytics default, data paths and alternatives in one place.
