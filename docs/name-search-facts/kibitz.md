# Kibitz (read for /power-local-llm/kibitz-review)

## 1. Not said up front
- Commentary is produced by calling the user's own claude or codex CLI; default model in the code is claude-opus-4-6, default interval 30 s. | https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts and /src/core/providers/anthropic.ts | read 2026-12-25
- The Codex provider passes no model name, so the user's Codex config decides, although the picker lists GPT-4o. | https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts | read 2026-12-25
- Published packages: Marketplace 0.0.9, npm/Homebrew 0.0.6 (both 2026-03-01); the 2026-10-02 fix is in none of them. | https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz and https://www.npmjs.com/package/@kibitzsh/kibitz | read 2026-12-25
## 2. Known problems
- README limits: only recently active sessions can be targeted; no multi-target broadcast. No user bug report found (issue #1 is a third-party cleanup draft). | https://github.com/kibitzsh/kibitz | read 2026-12-25
## 3. Reasons for care
- Commentary requests carry project name, session title and event summaries to the model provider; no local-model option documented. | https://github.com/kibitzsh/kibitz/tree/master/src/core | read 2026-12-25
- Privacy page: local storage, no sale of personal data, third-party CLIs follow their own policies; no country named. | https://kibitz.sh/privacy.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Emdash: desktop app for parallel agents. | /power-local-llm/emdash-review
- opcode: desktop interface for Claude Code. | /power-local-llm/opcode-review
- Mission Control: self-hosted team dashboard. | /power-local-llm/mission-control-review
## 5. What our page adds
- Version gap between channels, model defaults and data path read from the code. Not tested.
