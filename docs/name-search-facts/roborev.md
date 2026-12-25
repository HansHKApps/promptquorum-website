# roborev (read for /power-local-llm/roborev-review)

## 1. Not said up front
- README "local Ollama" example uses glm-5.1:cloud | https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc | read 2026-12-25
- Ollama cloud models run on Ollama's cloud service | https://docs.ollama.com/cloud | read 2026-12-25
## 2. Known problems
- Open: a rebase can lose reviews or move a pass onto changed code | https://github.com/kenn-io/roborev/issues/2772 | read 2026-12-25
## 3. Reasons for care
- Designed for trusted codebases; review agents run read-only commands, fix agents have full tool access in worktrees | https://github.com/kenn-io/roborev#security-model | read 2026-12-25
- Usage telemetry off unless opted in | https://github.com/kenn-io/roborev/blob/main/docs/configuration.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Open Code Review, PR-Agent (pull requests), OpenQodex (scanners plus second agent) | PromptQuorum reviews
## 5. What our page adds
- The cloud-tag detail and what stays on the machine
