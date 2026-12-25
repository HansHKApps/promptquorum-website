# ScreenMind (read for /power-local-llm/screenmind-review)

## 1. Not said up front
- Before 0.3.0 any web page you visited could send requests to the local dashboard (127.0.0.1:7777) and change settings, and via DNS rebinding read data; /api/auth/setup-complete could replace an existing PIN without login; agent routes could read, write and delete files outside the agents folder; all fixed in 0.3.0 (maker's own release notes) | https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0 | read 2026-12-25
- Encryption at rest is off by default (ENCRYPTION_ENABLED false); retention default 7 days | https://github.com/ayushh0110/ScreenMind#readme | read 2026-12-25
- Meeting transcription is off by default and records audio of Zoom/Teams/Webex/Slack/Discord/Meet | https://screenmind.space/voice-meetings/ | read 2026-12-25
## 2. Known problems
- Five open issues about meeting transcription at the time of reading (#38 to #42, dated 2026-12-23 and 2026-12-24); user reports, not verified | https://github.com/ayushh0110/ScreenMind/issues | read 2026-12-25
- Disk size for the model differs: README about 2 GB (E2B Q4_0), install page about 5 GB | README and https://screenmind.space/install/ | read 2026-12-25
- macOS: global hotkeys unsupported; Linux hotkeys need root or the input group | README | read 2026-12-25
## 3. Reasons for care
- Screenshots and read text can contain passwords, banking pages and chats; sensitive-data filter (card numbers by Luhn check, SSN, API keys, passwords) is the maker's claim | README | read 2026-12-25
- Recording audio or screens of other people is regulated differently by country; no legal advice in the article | n/a
- "6,500+ downloads", "zero telemetry", "100% local" are maker claims, attributed in the article | https://screenmind.space/ | read 2026-12-25
- Individual developer; no company, address, privacy policy with country or impressum found, so no HQ flag | https://screenmind.space/privacy/ | read 2026-12-25
## 4. Freshness
- Release v0.3.0 published 2026-12-10 (PyPI 0.3.0 same day); latest commit 2026-12-23 ("fix(windows): read app text with UI Automation or leave it to OCR"); not stale | https://github.com/ayushh0110/ScreenMind/releases | read 2026-12-25
## 5. Facts
- MIT licence (Copyright 2026 Ayush Shekhar); Python 3.10+; pip install screenmind; dashboard at http://127.0.0.1:7777; Gemma 4 E2B/E4B/12B via Model Hub, llama-server auto-downloaded or own; MCP server (python -m screenmind.mcp_server, extra screenmind[mcp]); Windows, macOS, Linux | README, pyproject, https://screenmind.space/install/ | read 2026-12-25
