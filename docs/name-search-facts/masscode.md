# massCode (read for /power-local-llm/masscode-review)

## 1. Not said up front
- AI Assistant: ordinary edit requests apply directly; review only when asked | https://masscode.io/documentation/ai.html | read 2026-12-25
- MCP: without the modify permission an agent can still read, create items and send saved HTTP requests | https://masscode.io/documentation/mcp/ | read 2026-12-25

## 2. Known problems
- v6 cannot open the legacy SQLite library; convert with v5.12.0 first | https://masscode.io/documentation/storage.html | read 2026-12-25

## 3. Reasons for care
- Vault files are plain text | https://masscode.io/documentation/storage.html | read 2026-12-25
- Published privacy policy covers the iOS app only | https://masscode.io/privacy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- QOwnNotes, SiYuan, Tolaria, SilverBullet (existing reviews): note tools with a different focus; not tested against each other

## 5. What our page adds
- Edit, agent-permission and migration checks before install; data flow; links to alternatives
