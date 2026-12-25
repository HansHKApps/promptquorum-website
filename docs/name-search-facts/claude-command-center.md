# Claude Command Center (read for /power-local-llm/claude-command-center)

## 1. Not said up front
- No authentication beyond an optional phone PIN; loopback trust model | https://github.com/amirfish1/ccc/blob/main/SECURITY.md | read 2026-12-25
- Headless Claude sessions are spawned with --dangerously-skip-permissions, no sandbox | https://github.com/amirfish1/ccc/blob/main/SECURITY.md | read 2026-12-25
- Release v7.10.0 had no DMG asset; site offered v7.9.0 app | https://github.com/amirfish1/ccc/releases | read 2026-12-25

## 2. Known problems
- Native Windows: foreground only, some features hidden | https://github.com/amirfish1/ccc/blob/main/docs/install.md | read 2026-12-25
- Engine support varies | https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md | read 2026-12-25

## 3. Reasons for care
- Anonymous daily ping on by default; CCC_TELEMETRY_DISABLED=1 | https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md | read 2026-12-25
- Free-model runs send prompts and files to third parties; one keyless tier logs for training | https://github.com/amirfish1/ccc/blob/main/docs/free-models.md | read 2026-12-25
- Phone access lets tailnet peers run commands unless restricted | https://github.com/amirfish1/ccc/blob/main/SECURITY.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- opcode: Claude Code only, desktop GUI | /power-local-llm/opcode-review
- T3 Code: web and phone front end | /power-local-llm/t3-code-review
- Emdash: parallel agents in git worktrees | /power-local-llm/emdash-review

## 5. What our page adds
- Permission and data-flow facts in one place before install.
