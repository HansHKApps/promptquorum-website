# Engram (Gentleman-Programming/engram), read 2026-12-25

- Website: https://gentlemanprogramming.com/engram/ ; repo: https://github.com/Gentleman-Programming/engram (MIT).
- Author: Alan Buscaglia (Gentleman Programming). Several unrelated products use the name "Engram".
- Version 3.9.0, released 2026-12-22; commits on main 2026-12-25.
- Single Go binary, SQLite + FTS5 at ~/.engram/engram.db; MCP stdio, CLI, HTTP API, TUI (README).
- Privacy (docs/privacy.md): no telemetry/analytics/ads; update check on by default (ENGRAM_NO_UPDATE_CHECK=1 disables; sends GH_TOKEN/GITHUB_TOKEN if set); connected agent may send memories to its model provider.
- Windows binaries not Authenticode-signed (docs/code-signing-policy.md).
- Open report: Windows writes fail with SQLite error 14 (issue 1937).
- HQ: unset (no country in a privacy document; no impressum found).
