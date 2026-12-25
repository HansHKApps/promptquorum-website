# chatz (read for /power-local-llm/chatz-review)

## 1. Not said up front
- No login rate limit; serves plain HTTP; session cookie not marked Secure; do not expose without something in front that limits logins | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
- Deleting a chat is a soft delete; rows stay in the database | https://psyb0t.github.io/chatz/chats/ | read 2026-12-25
- Stock image has no Node.js or Python, so stdio MCP servers need a command present in the image or a custom image | https://psyb0t.github.io/chatz/mcp/ | read 2026-12-25
## 2. Known problems
- No issues listed by `gh issue list` (we found none; that is not proof there are no bugs) | https://github.com/psyb0t/chatz/issues | read 2026-12-25
- Login failures are not rate limited | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
## 3. Reasons for care
- A stdio MCP server can read the container environment, including model API keys | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
- Per-chat MCP toggle is not access control | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
- chatz.log always records at debug level; debug logging can include full prompts | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
- Metrics (9091) and pprof (6060) listeners have no authentication | https://psyb0t.github.io/chatz/security/ | read 2026-12-25
- No backups made by the app | https://psyb0t.github.io/chatz/deployment/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Open WebUI: larger interface with document chat | /local-llms/open-webui-review and its directory tile | read 2026-12-25
- LibreChat: multi-provider chat with team features, MIT | /power-local-llm/librechat-review and its directory tile | read 2026-12-25
## 5. What our page adds
- The security limits and the container-networking point in one place, in nine languages.
