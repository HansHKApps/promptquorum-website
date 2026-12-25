# Codanna (read for /power-local-llm/codanna-review)

## 1. Not said up front
- --http accepts one fixed token written in the source; --https checks no token on /mcp; README does not mention it | https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs, https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs | read 2026-12-25
- Default embedding model is English-only; multilingual models are selectable | https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs | read 2026-12-25

## 2. Known problems
- User report (open): codanna index . in an uninitialized Git repo can scan the home folder | https://github.com/bartolli/codanna/issues/142 | read 2026-12-25
- Windows experimental; 0.17.0 last Intel Mac release | https://github.com/bartolli/codanna (README) | read 2026-12-25

## 3. Reasons for care
- Default bind 127.0.0.1; do not expose server modes without own access control | https://github.com/bartolli/codanna/blob/v0.18.0/src/cli/args.rs | read 2026-12-25
- Results go into the connected agent's model, which may be a cloud service (general reasoning about MCP, stated as such)

## 4. Alternatives (and when each is better)
- Repomix: one-file packing instead of an index | /power-local-llm/repomix-review
- CocoIndex: build your own indexing pipeline | /power-local-llm/cocoindex-review

## 5. What our page adds
- Server login behaviour, open scan report and platform limits in one place; no testing.
