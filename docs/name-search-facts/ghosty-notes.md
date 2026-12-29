# Ghosty Notes (read for /power-local-llm/ghosty-notes-review)

Read 2026-12-29. No hands-on test. Maker contact: Sam, Support Manager, ghostynotes.app (email to owner 2026-12-29; GrowthX Group, LLC, Wyoming).

## 1. Not said up front
- A built-in MCP server lets Claude Code, Cursor or Codex search meetings; it is free on every plan (the docs list seven tools, two of which can write, append-only). | https://ghostynotes.app/ and https://ghostynotes.app/pricing/ | read 2026-12-29
- The app ships no language model: summaries and chat do nothing until you connect LM Studio, Ollama or your own API key. Transcription is built in. | https://ghostynotes.app/docs/ai-models/ | read 2026-12-29
- Transcription uses two Parakeet models: Batch (about 600 MB, default, runs after you stop) and Streaming (about 120 MB, live, a little less accurate); 25 European languages. Whisper is not offered. | https://ghostynotes.app/docs/transcription-models/ | read 2026-12-29
- Requirements: Apple Silicon (M1 or later), about 1 GB free disk; Intel Macs are not supported. No minimum macOS version found. | https://ghostynotes.app/docs/install/ | read 2026-12-29
- App menus and settings are English; only a small part of the interface is translated. | https://ghostynotes.app/languages/ | read 2026-12-29
## 2. Known problems
- If macOS blocks the first launch, the install page tells users to choose Open Anyway in Privacy & Security (the changelog says builds are signed and notarised by Apple). | https://ghostynotes.app/docs/install/ , https://ghostynotes.app/changelog/ | read 2026-12-29
- An update can break the MCP config because it contains the app version in a file path; the fix is in the troubleshooting page. | https://ghostynotes.app/docs/install/ | read 2026-12-29
- Changelog 0.2.11 (5 November 2026) fixed "a serious bug that could delete notes you typed during a meeting". | https://ghostynotes.app/changelog/ | read 2026-12-29
- The live display follows the main language only; extra spoken languages show up after the meeting. | https://ghostynotes.app/languages/ | read 2026-12-29
## 3. Reasons for care
- Cloud transcription (Pro, your own key) sends the audio to the provider you pick; hosted AI notes send the transcript text, not audio. | https://ghostynotes.app/privacy/ and /docs/privacy/ | read 2026-12-29
- Update check via GitHub and anonymous usage events to PostHog, on by default, can be switched off in Settings. | https://ghostynotes.app/docs/privacy/ | read 2026-12-29
- The privacy policy lists further processors (for example Paddle for payments) for the website and Pro services; policy dated 6 October 2026. | https://ghostynotes.app/privacy/ | read 2026-12-29
- No source code or licence text found; the GitHub repo hosts release builds. | https://github.com/liamdb3149/ghosty-notes-releases | read 2026-12-29
- Recording consent is the user's responsibility (the site makes no legal-compliance claims). | https://ghostynotes.app/privacy/ | read 2026-12-29
## 4. Alternatives (and when each is better)
- Meetily (also Windows and Linux), OpenOats (single Markdown file), Muesli, Meeting Transcriber (MIT, open source). Our reviews. | read 2026-12-29
## 5. What our page adds
- Shows the data flow per setting in one place, the "no bundled language model" setup step, and same-category alternatives; no testing claimed.
