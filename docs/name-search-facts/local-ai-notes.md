# Local AI Notes (read for /power-local-llm/local-ai-notes-review)

## 1. Not said up front
- Requires iOS and iPadOS 26.2 or macOS 26 (store line says "iOS/macOS 26.x"; website: "For iOS 26.2, iPadOS 26.2 and macOS 26 or later") | https://local-ai-notes.app | read 2026-12-26
- Interface is English only; dates, reminders and cluster names are tuned for English and German | https://local-ai-notes.app (FAQ "Which languages does it understand?") | read 2026-12-26
- No sync: each device keeps its own notes; move notes by exporting a file (optionally encrypted) and importing it | https://local-ai-notes.app (FAQ) | read 2026-12-26
- Smart Mode language model is an optional separate download: LFM2.5 1.2B (about 0.8 GB, iPhone default), LFM2.5 2.6B (about 1.7 GB, Mac default), Qwen3 8B (about 5 GB, Macs with 16 GB or more) | https://local-ai-notes.app | read 2026-12-26
- Free, no account, no ads; one Universal Purchase download for iPhone, iPad, Mac; store file size about 288 MB; no in-app purchases shown in lookup | https://itunes.apple.com/lookup?id=6761732368 | read 2026-12-26
## 2. Known problems
- Locking a note is not separate encryption; titles remain visible in lists, notifications, Spotlight | https://local-ai-notes.app/privacy-policy | read 2026-12-26
- Recordings are not verbatim minutes; may be wrong or incomplete; user must obtain consent of recorded people | https://local-ai-notes.app/terms-of-use | read 2026-12-26
- We found no public issue tracker or repository (closed source) | read 2026-12-26
## 3. Reasons for care
- Closed source; terms forbid reverse-engineering, so on-device claims cannot be verified in code | https://local-ai-notes.app/terms-of-use | read 2026-12-26
- Data can leave the device in listed cases: Smart Mode download (Hugging Face sees IP address and app version), Apple speech language pack, calendar events synced by the calendar provider, Siri, iCloud Drive backups the user picks, shared exports | https://local-ai-notes.app/privacy-policy | read 2026-12-26
- LFM2.5 model licence: terms say a licence from Liquid AI is needed above an annual revenue threshold (figure not typed in our page) | https://local-ai-notes.app/terms-of-use | read 2026-12-26
- Maker is one individual developer, Germany (imprint, privacy policy controller) | https://local-ai-notes.app/impressum | read 2026-12-26
## 4. Alternatives (and when each is better)
- Whisper Notes (recording/transcription focus), Hillnote (synced Markdown notes, cross-platform), AI Notebook (open-source desktop), KnowNote (open-source desktop) | existing PromptQuorum reviews | read 2026-12-26
## 5. What our page adds
- Requirements, limits and data flow in one place; each statement attributed to the maker's page
