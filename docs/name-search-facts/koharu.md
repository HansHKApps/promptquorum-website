# Koharu (read for /power-local-llm/koharu-review)

## 1. Not said up front
- Official builds send crash and error reports with a window screenshot, logs, traces and machine ID; deliberate, no consent prompt or toggle (maintainer comment 2026-12-09) | https://github.com/koharu-rs/koharu/issues/1961 | read 2026-12-25
- Source at 0.128.0 sets send_default_pii(true) and unmasked session replay | https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs | read 2026-12-25
- No CPU-only mode; supported GPU required | https://koharu.rs/hardware | read 2026-12-25

## 2. Known problems
- The privacy page names Sentry, IP, URLs, file paths and identifiers but not screenshots | https://koharu.rs/privacy | read 2026-12-25

## 3. Reasons for care
- A hosted translation provider receives page text, and page images when Vision is on | https://koharu.rs/models/providers | read 2026-12-25
- Built-in gallery reads commercial manga sites; each site's terms apply | https://koharu.rs | read 2026-12-25

## 4. Alternatives (and when each is better)
- Immersive Translate: web pages and documents | https://immersivetranslate.com | read 2026-12-25
- Translate Books with LLMs: books and subtitles | https://github.com/hydropix/TranslateBooksWithLLMs | read 2026-12-25
- LibreTranslate: self-hosted text API | https://libretranslate.com | read 2026-12-25

## 5. What our page adds
- The crash-report behaviour with the maintainer's own statement, placed before install
