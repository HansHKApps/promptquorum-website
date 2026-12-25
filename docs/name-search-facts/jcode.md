# jcode (read for /power-local-llm/jcode-review)

## 1. Not said up front
- Usage telemetry is opt-out; server adds a country code | https://github.com/1jehuang/jcode/blob/master/TELEMETRY.md | read 2026-12-25
- Memory on by default; recall goes to a hosted decision service when a supported account or key exists | https://github.com/1jehuang/jcode/blob/master/docs/MEMORY_ARCHITECTURE.md | read 2026-12-25

## 2. Known problems
- User report: command check wrongly blocks a delete with stderr redirect (open) | https://github.com/1jehuang/jcode/issues/932 | read 2026-12-25

## 3. Reasons for care
- Destructive-command check is not a sandbox (authors' own comment) | https://github.com/1jehuang/jcode/blob/master/crates/jcode-command-risk/src/lib.rs | read 2026-12-25
- jcode.sh robots rules disallow Anthropic agents, so site pages were not used

## 4. Alternatives (and when each is better)
- OpenCode: broad provider choice, desktop option | /power-local-llm/opencode-review
- Aider: git-centred pair programming | /power-local-llm/aider-review
- Goose: desktop plus CLI | /power-local-llm/goose-review
- Codex CLI: OpenAI's agent with local mode | /power-local-llm/codex-cli-review

## 5. What our page adds
- Telemetry switch, memory service and command check in one place.
