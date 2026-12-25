# LoLLMs / Lollms WebUI (read for /power-local-llm/lollms-webui-review)

## 1. Not said up front
- The old WebUI README says it keeps a minimal support and will eventually be replaced by the new lollms project | https://github.com/ParisNeo/lollms-webui#readme | read 2026-12-25
- LoLLMs release v2.3.1 (2026-11-23) has no installer assets; setup is by run.bat / run.sh | https://github.com/ParisNeo/lollms/releases/tag/v2.3.1 | read 2026-12-25
- No minimum RAM or VRAM published; no model bundled | https://github.com/ParisNeo/lollms | read 2026-12-25
## 2. Known problems
- User reports of failed installs (issues 17 and 18, open; maintainer replied) | https://github.com/ParisNeo/lollms/issues/17 and /18 | read 2026-12-25
- Old WebUI advisories GHSA-w6c4-c4gj-m272 and GHSA-mcwr-5469-pxj4 (critical, March 2026) list no patched version; later commits contain related fixes, no release after v14 found | https://github.com/ParisNeo/lollms-webui/security/advisories | read 2026-12-25
- LoLLMs advisories GHSA-8pjr-v27j-93gh, GHSA-3qvf-mxm5-f52f fixed in 2.2.0 | https://github.com/ParisNeo/lollms/security/advisories | read 2026-12-25
## 3. Reasons for care
- Default host 0.0.0.0; open registration with admin approval; placeholder ENCRYPTION_KEY in .env.example | https://github.com/ParisNeo/lollms/blob/main/.env.example, backend/config.py | read 2026-12-25
- Tools and MCP servers run with the server's permissions | repo docs/markdown/help/zoos-and-extensions.md | read 2026-12-25
- User report: admin-defined Flow Studio nodes executed with exec() (open); help page describes a locked-down sandbox | https://github.com/ParisNeo/lollms/issues/16 | read 2026-12-25
- A reporter announced an undisclosed vulnerability (open since 2026-05-31) | https://github.com/ParisNeo/lollms/issues/15 | read 2026-12-25
- Cloud bindings send prompts to the provider; website says data never leaves the machine | https://lollms.com | read 2026-12-25
## 4. Alternatives (and when each is better)
- Open WebUI (common UI for Ollama), LibreChat (many providers, team), AnythingLLM (documents, desktop app), Onyx (company search) | our reviews and tiles | read 2026-12-25
## 5. What our page adds
- Which of the two projects to install, the old advisories and the default settings in one place.
