# Mercury Agent (read for /power-local-llm/mercury-agent-review)

## 1. Not said up front
- Four reports about approvals on chat channels and sub-agents (issues 373-376, one GitHub user, 2026-12-23) were open, fix pull requests unmerged | https://github.com/cosmicstack-labs/mercury-agent/issues/376 | read 2026-12-25
- Phone apps are not in the app stores; build from source | https://github.com/cosmicstack-labs/mercury-agent | read 2026-12-25
## 2. Known problems
- Desktop builds are not code-signed (also stated on the home page) | https://mercuryagent.sh/download | read 2026-12-25
- Open request for notarised macOS builds | https://github.com/cosmicstack-labs/mercury-agent/issues/317 | read 2026-12-25
## 3. Reasons for care
- The agent runs shell commands and edits files; modes Auto, Ask Me, Allow All | https://github.com/cosmicstack-labs/mercury-agent | read 2026-12-25
- Cloud providers receive what is sent to the model | https://github.com/cosmicstack-labs/mercury-agent | read 2026-12-25
- Optional CAPTCHA plugin can use paid solving services | https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Hermes Agent: self-improving skills and memory | /power-local-llm/hermes-agent-review | read 2026-12-25
- OpenClaw: orchestration framework | /power-local-llm/openclaw-review | read 2026-12-25
## 5. What our page adds
- Permission-report status with date, platform requirements, difference from Mercury CLI
