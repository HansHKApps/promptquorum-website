# Browser MCP (read for /power-local-llm/browser-mcp-review)

## 1. Not said up front
- upload reads and screenshot --path, pdf and download write files anywhere the user or agent points them; agents can upload any readable file and overwrite any writable file | https://browsermcp.io/docs/how-it-works | read 2026-12-25
- This changed in 2.2 (2026-10-30); before, uploads and screenshots were limited to MCP roots | https://browsermcp.io/changelog | read 2026-12-25
- Extension usage data goes to the maker's analytics, Amplitude and PostHog; "Share usage data" turns it off | https://browsermcp.io/privacy (dated 2026-12-25) | read 2026-12-25
## 2. Known problems
- User reports, open issues: large upload hangs the session (#229); tab cannot be closed after reconnect (#233) | https://github.com/BrowserMCP/mcp/issues/229 , /233 | read 2026-12-25
- 2.0 is a rewrite; 1.x extension and server do not work with 2.x | https://browsermcp.io/docs/updating | read 2026-12-25
## 3. Reasons for care
- chrome.debugger permission and access to all sites | https://github.com/BrowserMCP/mcp/blob/main/apps/extension/wxt.config.ts and https://browsermcp.io/changelog | read 2026-12-25
- AI app sees what it reads and may send it to its provider | https://browsermcp.io/privacy | read 2026-12-25
- Pairing does not protect against malware running as the user | https://browsermcp.io/docs/how-it-works | read 2026-12-25
## 4. Alternatives (and when each is better)
- TabPilot: per-site approvals and local audit log | tile apps/tabpilot.ts and /power-local-llm/tabpilot-review | read 2026-12-25
- Nanobrowser: agent inside the browser with Ollama / LM Studio | /power-local-llm/nanobrowser-review | read 2026-12-25
- Browser Use: library for own automation | /power-local-llm/browser-use-review | read 2026-12-25
## 5. What our page adds
- File, data and maintenance points in one place, with a comparison table. No testing claimed.
