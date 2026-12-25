# Nosia — fact file (read 2026-12-25)

originalSource: https://nosia.ai/en/
nugget angle: Mac setup downloads about 6.94 GB of models (https://nosia.ai/en/, read 2026-12-25)
EN title: Nosia Review: Mac Setup Downloads About 6.94 GB of Models

## Freshness
- GitHub dilolabs/nosia (MIT, 214 stars, created 2024-06-10, not archived): release v0.7.1 published 2026-12-02 (notebook UX, dependency bump); v0.7.0 2026-11-27 (asset Nosia-Native-arm64.dmg); v0.6.1 2026-11-03. Latest commits on main 2026-12-02. pushed_at 2026-12-14 not counted (no release or main commit seen).
- Stale warning: off (23 days).

## Product (nosia.ai/en/, nosia.ai/engagement/, README)
- Assistant that answers from own notes and documents with sources; RAG; MCP; OpenAI-compatible API; Notes workspace; accounts; Docker Compose server install (curl get.nosia.ai | sh, irm get.nosia.ai/install.ps1 | iex). Website advises reading any script before running it.
- Mac app: Apple M1 or later, macOS 26.5 or later, about 16 GB memory or more; not intended for Intel Macs; 5-step install from .dmg; first setup needs internet and downloads about 6.94 GB for two default models (site names Olala for chat and BGE-M3 for search); macOS may ask admin password, network access, Keychain access. Website shows v0.7.0 / "Nosia pour macOS 1.1 (13)".
- Linux Debian/Ubuntu and Windows 10/11 with Docker Desktop. Server default models per README: ai/granite-4.0-h-tiny and ai/granite-embedding-multilingual; any Docker Hub AI model via LLM_MODEL.
- Data: "On this Mac" workspace = AI runs on the computer, conversations/files stored there; Nosia Cloud / other servers / external connections: depends on configuration; review MCP permissions. Site: "Can I trust every answer? No." No telemetry statement on site or README. No privacy policy linked from nosia.ai.
- Pricing: free to install, MIT; hosted services/support not necessarily free; no prices listed.

## HQ
- dilolabs.fr/about: Dilolabs SARL, 9 rue du Renard, 76000 Rouen, France; RCS Rouen 810 210 047; publisher Cyril Blaecke; host Infomaniak (Switzerland). dilolabs.fr/privacy names the same address and the CNIL but does not mention Nosia. -> hqCountry FR, source https://dilolabs.fr/about.

## Alternatives linked
anythingllm-review, kotaemon-review, privategpt-review (all exist in slugs.ts). Compare block filled (document-pdf-chat segment).
