# Codex CLI (read for /power-local-llm/codex-cli-review)

## 1. Not said up front
- Custom/local providers must speak the Responses API; wire_api "chat" was removed | https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs | read 2026-12-25
- --oss needs Ollama 0.13.4+ ; default model gpt-oss:20b (LM Studio openai/gpt-oss-20b), pulled if missing | https://github.com/openai/codex/blob/main/codex-rs/ollama/src/lib.rs | read 2026-12-25
- Ollama recommends at least 64k tokens of context | https://docs.ollama.com/integrations/codex | read 2026-12-25
- CLI listed for Plus, Pro, Business, Enterprise, Edu, API key; not for Free/Go | https://learn.chatgpt.com/docs/pricing | read 2026-12-25
## 2. Known problems
- User report: MCP tools with non-OpenAI Responses providers | https://github.com/openai/codex/issues/26234 (title only read) | read 2026-12-25
- README offers PowerShell installer while docs/install.md lists Windows 11 via WSL2 | https://github.com/openai/codex/blob/main/docs/install.md | read 2026-12-25
## 3. Reasons for care
- Anonymous usage data on by default; transcripts in ~/.codex | https://learn.chatgpt.com/docs/config-file/config-advanced | read 2026-12-25
- Individual-user content may train models, opt-out available | https://openai.com/policies/row-privacy-policy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenCode (many providers), Aider (git-based pair programming), goose (desktop + CLI) | PromptQuorum tiles and reviews
## 5. What our page adds
- The local-model requirements in one place, plus telemetry switch.
