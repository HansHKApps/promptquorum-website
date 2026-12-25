# Meeting Transcriber (read for /power-local-llm/meeting-transcriber-review)

## 1. Not said up front
- Default summary provider (Homebrew build and DMG) is the Claude Code CLI: transcript with speaker names, date and time goes to Anthropic or wherever the CLI points, unless a local model or None is chosen | https://meetingtranscriber.app/privacy.html and https://github.com/pasrom/meeting-transcriber (README) | read 2026-12-25
## 2. Known problems
- Apple Silicon and macOS 14.2 or later only | https://github.com/pasrom/meeting-transcriber | read 2026-12-25
- Maker says speaker separation on noisy calls with many speakers is still hit and miss | https://meetingtranscriber.app/ | read 2026-12-25
## 3. Reasons for care
- Voice profiles (speaker embeddings) are stored locally | https://meetingtranscriber.app/privacy.html | read 2026-12-25
- Recording consent is the user's responsibility | https://meetingtranscriber.app/terms.html | read 2026-12-25
- Opt-in microphone-based call detection starts recording without a prompt | README | read 2026-12-25
- Notion export includes the full transcript by default once switched on | https://meetingtranscriber.app/privacy.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Meetily (also Windows and Linux), OpenOats (single Markdown file), Muesli (dictation too) | our reviews | read 2026-12-25
## 5. What our page adds
- Data flow per summary setting and limits in one place; no testing claimed.
