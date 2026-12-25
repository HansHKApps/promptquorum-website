# Archon (read for /power-local-llm/archon-review)

## 1. Not said up front
- Claude Code SDK runs in bypassPermissions mode; no per-action confirmation | https://archon.diy/reference/security/ | read 2026-12-25
- A git worktree is not a security or network boundary | https://archon.diy/reference/security/ | read 2026-12-25
- Anonymous telemetry on by default; opt-out ARCHON_TELEMETRY_DISABLED=1 or DO_NOT_TRACK=1 | https://github.com/coleam00/Archon | read 2026-12-25

## 2. Known problems
- None stated on the page; open issues read were feature and design items | https://github.com/coleam00/Archon/issues | read 2026-12-25

## 3. Reasons for care
- x64 binaries require AVX2; coding agents installed and signed in separately | https://archon.diy/getting-started/installation/ | read 2026-12-25
- No privacy policy or terms page found on archon.diy (404) | https://archon.diy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Dagu: general scheduled jobs in YAML | /power-local-llm/dagu-review
- Kestra: server orchestration | /power-local-llm/kestra-review
- Emdash: parallel agent CLIs on the desktop | /power-local-llm/emdash-review
- opcode: desktop GUI for Claude Code | /power-local-llm/opcode-review

## 5. What our page adds
- Permission mode, isolation limits and telemetry switch in one place.
