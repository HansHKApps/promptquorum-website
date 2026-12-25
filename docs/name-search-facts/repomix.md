# Repomix (read for /power-local-llm/repomix-review)

## 1. Not said up front
- By default the MCP server can read any path the host user can; --sandbox confines it | https://repomix.com/guide/mcp-server | read 2026-12-25
- Website uploads (ZIP, folders) are stored temporarily on Repomix servers, deleted after processing; Google Analytics, Cloudflare Turnstile | https://repomix.com/guide/privacy | read 2026-12-25
## 2. Known problems
- User report, open: --compress drops multi-line Python functions | https://github.com/yamadashy/repomix/issues/2104 | read 2026-12-25
- User report, open: --remove-comments cuts Rust code | https://github.com/yamadashy/repomix/issues/2060 | read 2026-12-25
## 3. Reasons for care
- Security advisories, two rated high, fixed in 1.14.1 and 1.18.1 | https://github.com/yamadashy/repomix/security/advisories | read 2026-12-25
- Secret check is Secretlint-based and can be disabled | https://repomix.com/guide/security | read 2026-12-25
## 4. Alternatives (and when each is better)
- Aider, Cline, opencode (agent reads files itself); Gitingest named in the README for Python users
## 5. What our page adds
- MCP and website data-path warnings in one place
