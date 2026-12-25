# Backglance (read for /power-local-llm/backglance-review)

## 1. Not said up front
- The home page says "By default, it uses a local AI"; the docs add that the local AI engine is not installed by default and is a separate download of about 16-605 MB | https://backglance.kyosweb.com/docs/en/ai-configuration/ | read 2026-12-25
- A cloud API receives app names, window titles, the activity timeline and the "About you" text; chat also sends questions and OCR screen text; screenshot images are not uploaded | https://backglance.kyosweb.com/docs/en/ai-configuration/ | read 2026-12-25
- Monthly AI reports are still in development and cannot be generated | https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/ | read 2026-12-25
- Cloud sync is off by default; AI summaries, chat history and screen text sync only when each is enabled; screenshot images never sync | https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/ | read 2026-12-25
## 2. Known problems
- Windows installer is not signed yet ("Windows protected your PC") | https://backglance.kyosweb.com/en/ | read 2026-12-25
- Linux: Ubuntu 22.04+, Debian 12+ or Fedora; on Wayland only GNOME 46-51 | https://backglance.kyosweb.com/en/ | read 2026-12-25
- Open user report (version 0.11.1): small on-device models copy untranslated strings and window-title noise from the AI prompt input into the summary | https://github.com/Tomotsugu-dev/Backglance/issues/245 | read 2026-12-25
- Release notes: do not downgrade to 0.12 or earlier; once cloud sync encryption is on, not to 0.13 or earlier | https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3 | read 2026-12-25
## 3. Reasons for care
- Records focused app, window titles (for AI), website domains; screenshots and OCR are optional and off by default; screenshots kept 7 days | https://backglance.kyosweb.com/docs/en/activity-record/ | read 2026-12-25
- 0.14.3 release note: devices that could not see other devices' data now apply their Privacy settings on update and delete matching local records and screenshots | https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3 | read 2026-12-25
- No privacy policy, imprint, company or country on the site (/privacy, /terms, /imprint 404); footer "Backglance contributors" | https://backglance.kyosweb.com/ | read 2026-12-25
- Resource figures in the docs are the maker's own measurements of 0.14.1 on one PC and one MacBook Air | https://backglance.kyosweb.com/docs/en/resource-usage/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Dayflow (MIT, Mac only, screenshot-based work journal) and Screenpipe (screen and audio history for agents; source-available commercial licence) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- What stays on the computer, what a cloud AI or cloud sync sends, and what to check before installing, in one place.
