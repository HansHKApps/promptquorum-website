# Ollama Client (read for /power-local-llm/ollama-client-review)

## 1. Not said up front
- Optional olc helper starts or reuses Ollama with extension access already configured, so OLLAMA_ORIGINS need not be set by hand; needs Node.js 22.12+; installed with a curl (macOS/Linux) or PowerShell one-liner | https://github.com/Shishir435/ollama-client | read 2026-12-25
- Minimum browsers: Chrome/Edge/Brave 116, Firefox 114 | README | read 2026-12-25
## 2. Known problems
- Videos without accessible captions cannot be transcribed yet; Firefox tab groups need an optional permission; web search results depend on upstream engines that may rate-limit | README | read 2026-12-25
## 3. Reasons for care
- Remote endpoint: prompts are sent there; remote search provider sees queries | https://www.ollamaclient.in/legal/privacy-policy/ | read 2026-12-25
- "Local inference only" mode rejects cloud-tagged models, but a local proxy can still forward requests | README | read 2026-12-25
- Do not expose a model server to the internet without authentication; olc --lan opens Ollama to the trusted network | README | read 2026-12-25
- Privacy policy names no company, address or country; gives effective date Feb 2026 and last-updated Dec 2026 without explanation | privacy policy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Page Assist (/local-llms/page-assist-review), PageGrok (/power-local-llm/pagegrok-review), BrowserOS (/power-local-llm/browseros-review) | read 2026-12-25
## 5. What our page adds
- The olc setup path, data flow and permissions in one place
