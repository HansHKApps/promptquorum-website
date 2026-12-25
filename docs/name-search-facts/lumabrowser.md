# LumaBrowser (read for /power-local-llm/lumabrowser-review)

## 1. Not said up front
- A connected agent (MCP, WebDriver, CDP client) sees what the browser sees; README warns the model behind it can see the same, and the Docker REST API on port 3000 needs no key by default | https://github.com/amurgola/LumaBrowser#readme (For your agents and tools, Security) | read 2026-12-25
- Usage ping (version, platform, machine id) every 5 minutes and an update check go to lumabyte.com by default; switchable in Settings | https://github.com/amurgola/LumaBrowser#readme (What leaves your machine) | read 2026-12-25
## 2. Known problems
- Mac build only for Apple Silicon (M1 or later); image generation on Mac runs on the CPU | https://lumabyte.com/getting-started | read 2026-12-25
- Getting-started page still names version 2.2.6 while GitHub release is 2.3.12; SmartScreen prompt on Windows, developer-not-verified prompt on macOS | https://lumabyte.com/getting-started | read 2026-12-25
## 3. Reasons for care
- README lists voice cloning among voice features, no consent guidance given | https://github.com/amurgola/LumaBrowser#readme | read 2026-12-25
- Dual license: AGPL-3.0-or-later plus commercial license from Lumabyte, LLC; contributions need a signed CLA | https://github.com/amurgola/LumaBrowser#readme (License, Contributing) | read 2026-12-25
## 4. Alternatives (and when each is better)
- BrowserOS (Chromium AI browser, local chat models), Nanobrowser (extension agent in a side panel), Jan (offline chat app), LM Studio (model browser + server) | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Agent-access warning, the list of what leaves the machine, hardware tiers and platform limits in one place. Not installed or tested.
Other: robots.txt of lumabyte.com allows ClaudeBot (disallows /admin, /api/, /install/, /billing/ etc.). Last upstream update 2026-12-25 (release 2.3.12) | https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12. HQ US: privacy policy "We're a US limited liability company"; terms: Ohio limited liability company | https://lumabyte.com/privacy , https://lumabyte.com/terms
