# JoeBro (read for /power-local-llm/joebro-review)

## 1. Not said up front
- Mac app needs Apple Silicon with macOS 26 or later; JoeBro Mobile for iPhone is built from source in Xcode (iOS 17+, free Apple ID works) | https://joebro.pages.dev/faq/ | read 2026-12-25
- The Windows/Linux route is a separate JoeBro Desktop (Python 3.10+) per the FAQ; the README points to JoeBro Legacy for a Rust app | https://joebro.pages.dev/faq/ and https://github.com/joexk1/JoeBro | read 2026-12-25
- Phone approvals work with the Mac app, not yet with the desktop app | https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/ | read 2026-12-25
## 2. Known problems
- Windows build is unsigned for now | https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/ | read 2026-12-25
- With phone access on, the Mac must be awake with JoeBro open | https://github.com/joexk1/JoeBro/blob/main/GETTING_STARTED.md | read 2026-12-25
- Subagent nesting verified for Claude Code, best effort for Codex and OpenCode | https://github.com/joexk1/JoeBro/blob/main/CHANGELOG.md | read 2026-12-25
## 3. Reasons for care
- Agents act inside bound project folders; backend listens on 127.0.0.1 unless phone access is on (then LAN/Tailscale with a token) | https://joebro.pages.dev/privacy/ | read 2026-12-25
- Maker is not named: no company, address or country on site or privacy page | https://joebro.pages.dev/privacy/ | read 2026-12-25 (we found nothing; not "there is none")
- Cloak Mode (on by default) masks secrets before cloud requests | https://joebro.pages.dev/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenChamber (workspace on OpenCode, remote access) | /power-local-llm/openchamber-review | read 2026-12-25
- Claude Command Center (local dashboard for Claude Code and Codex sessions) | /power-local-llm/claude-command-center-review | read 2026-12-25
- Hermes Desktop (personal-agent app) | /power-local-llm/hermes-desktop-review | read 2026-12-25
## 5. What our page adds
- Platform limits per route in one place, privacy statements attributed, alternatives; no hands-on testing.
