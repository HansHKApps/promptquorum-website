# Sillage (read for /power-local-llm/sillage-review)

## 1. Not said up front
- Local models only via the OpenCode agent: docs/OPENCODE.md lists Ollama, LM Studio and vLLM as custom endpoints (also OpenAI- or Anthropic-compatible servers); the home page has one line on this and says self-hosting Sillage does not make the other agents' models local | https://github.com/MarlBurroW/sillage/blob/main/docs/OPENCODE.md | read 2026-12-25
- No Sillage subscription; you bring accounts, subscriptions or API keys | https://usesillage.dev/ | read 2026-12-25
## 2. Known problems
- Desktop app not yet signed on Windows or notarized on macOS; Windows needs Git for Windows | https://github.com/MarlBurroW/sillage | read 2026-12-25
- No built-in backup per the security page | https://usesillage.dev/security.html | read 2026-12-25
## 3. Reasons for care
- Agents and terminals run under the host's system account and can access its files; Sillage accounts do not isolate users at OS level | https://github.com/MarlBurroW/sillage | read 2026-12-25
- Each agent CLI sends prompts and code to its provider through your account or API key | https://usesillage.dev/security.html | read 2026-12-25
- Secrets encrypted with AES-256-GCM, key in the data folder | https://usesillage.dev/security.html | read 2026-12-25
- Server install uses a curl-piped shell script; remote access needs VPN or protected HTTPS proxy | README | read 2026-12-25
- Release pace: v0.62.0 2026-12-20, v0.63.0 2026-12-21, v0.63.1 2026-12-22 | GitHub releases API | read 2026-12-25
- accounts.md: no automatic rotation or pooling of accounts described; each conversation uses one selected account | https://github.com/MarlBurroW/sillage/blob/main/docs/accounts.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenCode (the agent itself), Cline (VS Code), Goose (local-first agent) | /power-local-llm/opencode-review | read 2026-12-25
## 5. What our page adds
- Local-model path (OpenCode only) set against the cloud agents, plus data flow and installer warnings
