# CloudCLI (read for /power-local-llm/cloud-cli-review)

## 1. Not said up front
- The npm / self-hosted server binds to 0.0.0.0 (all interfaces) unless HOST is set; `.env.example` says to use 127.0.0.1 to restrict to localhost | https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts , https://github.com/siteboon/claudecodeui/blob/main/.env.example | read 2026-12-25
- The Desktop app binds its local server to 127.0.0.1 unless the expose-on-network setting is on | https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js | read 2026-12-25
- The server speaks plain HTTP; whoever signs in gets a shell on the machine | https://cloudcli.ai/docs/installation/remote-server | read 2026-12-25
- One account per install, created on first visit; no password change or email reset in the self-hosted app | https://cloudcli.ai/docs/configuration/login-and-accounts | read 2026-12-25

## 2. Known problems
- Desktop installers are attached to v1.37.9 (16 November 2026) while the latest release is v1.37.14 (21 December 2026); macOS DMG is arm64 only | https://github.com/siteboon/claudecodeui/releases , https://cloudcli.ai/download | read 2026-12-25
- Three critical security advisories (command injection, unauthenticated RCE over WebSocket), published March 2026, listed as patched in 1.24.0 / 1.25.0 | https://github.com/siteboon/claudecodeui/security/advisories | read 2026-12-25

## 3. Reasons for care
- The privacy policy says it does not cover the self-hosted open-source software | https://cloudcli.ai/privacy | read 2026-12-25
- Claude Code tools are disabled by default; settings are written to ~/.claude | https://cloudcli.ai/docs/configuration/tools-and-permissions | read 2026-12-25
- Models are not included; each agent uses the user's own subscription or API key | https://cloudcli.ai/docs/features/custom-models | read 2026-12-25

## 4. Alternatives (and when each is better)
- opcode: desktop GUI for Claude Code only | /power-local-llm/opcode-review | read 2026-12-25
- T3 Code: desktop, web and phone interface for coding agents | /power-local-llm/t3-code-review | read 2026-12-25
- Orca: agents in parallel git worktrees with phone companion apps | /power-local-llm/orca-review | read 2026-12-25
- Emdash: desktop app for many agent CLIs in worktrees, also over SSH | /power-local-llm/emdash-review | read 2026-12-25

## 5. What our page adds
- The bind-address difference between the npm server and the Desktop app, the desktop version lag and the privacy-policy scope in one place. Not tested by PromptQuorum.
