# Hob by Frigade (read for /power-local-llm/hob-review)

## 1. Not said up front
- MCP servers added as connectors are not sandboxed | https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md | read 2026-12-25
- Installed copies download updates in the background and install them on quit | https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts | read 2026-12-25
## 2. Known problems
- User report: chats fail with context-shift errors on Windows 11 | https://github.com/FrigadeHQ/hob/issues/18 | read 2026-12-25
- User report: web search fails on Windows 11 | https://github.com/FrigadeHQ/hob/issues/24 | read 2026-12-25
## 3. Reasons for care
- App not yet signed with a Microsoft certificate on Windows | https://hob.chat | read 2026-12-25
- No privacy policy page found on hob.chat (/privacy and /terms return 404) | https://hob.chat | read 2026-12-25
## 4. Alternatives (and when each is better)
- Jan (model choice), GPT4All (local documents, no update since May 2025), LM Studio (model server) | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Sandbox limits, network requests, update behaviour and hardware needs in one place.
