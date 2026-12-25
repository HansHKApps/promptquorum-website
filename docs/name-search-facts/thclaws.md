# thClaws (read for /power-local-llm/thclaws-review)

## 1. Not said up front
- The default permission mode is auto: all tools, including shell commands, run without a prompt. | https://thclaws.ai/manual/ch05-permissions.html | read 2026-12-25
- The shipped default in the source code is "auto"; the README speaks of approval per mutating call unless auto-approve was chosen. | https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs | read 2026-12-25
- Some model routes run under a Claude Pro/Max or ChatGPT subscription; users should check those providers' terms. | https://thclaws.ai/manual/ch06-providers-models-api-keys.html | read 2026-12-25

## 2. Known problems
- Open issue #245: Web UI plan mode hang. | https://github.com/thClaws/thClaws/issues/245 | read 2026-12-25
- Open issue #244: trust prompt reappears. | https://github.com/thClaws/thClaws/issues/244 | read 2026-12-25

## 3. Reasons for care
- macOS Gatekeeper warning on first start per the installation manual. | https://thclaws.ai/manual/ch02-installation.html | read 2026-12-25
- The manual warns that small local models fumble tool calls and suggests Gemma 4 26B or larger. | https://thclaws.ai/manual/ch02-installation.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- opencode: when only a terminal coding agent is needed. | /power-local-llm/opencode-review | read 2026-12-25
- goose: when a foundation-governed desktop and CLI agent is preferred. | /power-local-llm/goose-review | read 2026-12-25
- Agent Zero: when a smaller web or terminal autonomous agent is enough. | /power-local-llm/agent-zero-review | read 2026-12-25

## 5. What our page adds
- States the default permission mode from manual and source, and the command that changes it. | https://thclaws.ai/manual/ch05-permissions.html | read 2026-12-25
