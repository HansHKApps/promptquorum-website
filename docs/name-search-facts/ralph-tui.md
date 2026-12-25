# Ralph TUI (read for /power-local-llm/ralph-tui-review)

## 1. Not said up front
- Claude Code plugin in 0.12.1 has skipPermissions = true by default, passes --dangerously-skip-permissions and sets IS_SANDBOX=1 | https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts | read 2026-12-25
- Sandbox is opt-in, not a VM-level boundary, not supported natively on Windows | https://ralph-tui.com/docs/configuration/sandbox | read 2026-12-25
## 2. Known problems
- package.json asks for Bun >=1.3.6; installation page says 1.0.0 | https://github.com/subsy/ralph-tui/blob/v0.12.1/package.json | read 2026-12-25
- Amp, Antigravity, Grok are on main and on the site but not in the 0.12.1 package | https://github.com/subsy/ralph-tui/tree/v0.12.1/src/plugins/agents | read 2026-12-25
- User report, open: interrupted session can be saved as completed | https://github.com/subsy/ralph-tui/issues/462 | read 2026-12-25
- GitHub Releases still shows v0.12.0 as latest; npm has 0.12.1 (2026-12-25) | https://www.npmjs.com/package/ralph-tui | read 2026-12-25
## 3. Reasons for care
- Remote listener binds all interfaces once a token is set | https://github.com/subsy/ralph-tui/blob/v0.12.1/src/remote/server.ts | read 2026-12-25
- Task text and code go to the connected agent's provider unless a local model is configured | https://ralph-tui.com/docs/plugins/agents/opencode | read 2026-12-25
## 4. Alternatives (and when each is better)
- opencode (the agent itself), Emdash (parallel agents in a desktop app), Mission Control (self-hosted task dispatch) | PromptQuorum reviews
## 5. What our page adds
- Permission defaults, version gap and the Ollama route in one place
