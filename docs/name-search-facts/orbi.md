# Orbi (read for /power-local-llm/orbi-review)

## 1. Not said up front
- Agent sessions have full network access; no network sandbox or command whitelist; self-hosted sessions run as the Runner user. | https://orbi.build/trust | read 2026-12-25
- A gh command the agent runs in its shell is not intercepted by the engine guard. | https://github.com/orbi-build/orbi/blob/main/docs/security.mdx | read 2026-12-25
- macOS launchd path not yet verified on real hardware. | https://github.com/orbi-build/orbi#readme | read 2026-12-25
- CI is a merge gate only when the repository reports CI. | https://orbi.build/trust | read 2026-12-25
## 2. Known problems
- None recorded from user reports in this run.
## 3. Reasons for care
- Autonomous merges and release pushes to the base branch. | docs/security.mdx | read 2026-12-25
- Needs GitHub as state store; not an offline workflow. | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Aider: steer each change yourself in the terminal. | /power-local-llm/aider-review
- OpenHands: agent platform. | /power-local-llm/openhands-review
- Agent Zero: autonomous agent that can code. | /power-local-llm/agent-zero-review
## 5. What our page adds
- Safety limits and requirements in one place.
