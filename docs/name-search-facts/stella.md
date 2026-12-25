# Stella (read for /power-local-llm/stella-review)

Product: stella, the open-source legal workspace by stella labs, s.r.o. (stll.app, github.com/stella/stella). Not the Atari 2600 emulator of the same name (github.com/stella-emu/stella).

## 1. Not said up front
- On a model served by your own OpenAI-compatible server, v0.9.140 refuses a PDF attached to a chat; Word, Excel, text, CSV and Markdown files are converted to text first and are not stopped by this check. With anonymized sending switched on (off by default), PDFs are refused for any model | https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts ; https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts ; https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/stream-chat.ts | read 2026-12-25 (code reading, not tested)
- A model server on a private network needs OPENAI_COMPATIBLE_PRIVATE_ORIGINS; otherwise only public HTTPS addresses | https://github.com/stella/stella/blob/main/docs/self-hosting.md | read 2026-12-25
- Self-hosting needs PostgreSQL 18+, Redis or Valkey, RustFS, Gotenberg, 2 GB RAM minimum; the web app runs as its own process | same | read 2026-12-25
- The desktop app is a companion to a stella server or stella cloud | https://github.com/stella/stella/blob/main/apps/desktop/README.md | read 2026-12-25
- No price list on the website or terms | https://stll.app/terms/ | read 2026-12-25

## 2. Known problems
- The project calls itself beta; the terms say it may contain defects, change or be discontinued | https://stll.app/terms/ | read 2026-12-25
- A desktop build is refused by the server once a newer one has been out for 30 days | https://github.com/stella/stella/blob/main/docs/releases.md | read 2026-12-25

## 3. Reasons for care
- Legal documents: README says it does not provide legal advice and AI output can be wrong | https://github.com/stella/stella | read 2026-12-25
- Hosted service stores data in AWS Frankfurt, uses PostHog EU analytics and Polar for payments | https://stll.app/privacy/ | read 2026-12-25
- Dictation can also be sent to a cloud transcription model | https://github.com/stella/stella/blob/main/apps/desktop/src/i18n/langs/en.json | read 2026-12-25

## 4. Alternatives (and when each is better)
- Return Editor: desktop contract editor with a bundled local model, no server to run | /power-local-llm/return-editor-review | read 2026-12-25
- Kotaemon / Open Notebook: smaller self-hosted document chat | /power-local-llm/kotaemon-review, /power-local-llm/open-notebook-review | read 2026-12-25
- Onyx: team search and chat over company sources | /power-local-llm/onyx-review | read 2026-12-25

## 5. What our page adds
- The PDF attachment limit for own-server models, the private-network setting and the service list in one place.
