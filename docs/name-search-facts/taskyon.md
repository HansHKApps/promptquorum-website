# Taskyon (read for /power-local-llm/taskyon-review)

## 1. Not said up front
- In v0.6.1 the settings file preselects the Taskyon-hosted provider (share.taskyon.space), with a limited free key shipped in the app | https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json | read 2026-12-25 (source reading, not observed in a running app)
- The preset local server profile points to localhost port 8080; Ollama or LM Studio users change the address | same file; public/docs/user/providers-and-models.md | read 2026-12-25
## 2. Known problems
- Records and files are stored as plaintext; provider keys and tool secrets are encrypted | https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md | read 2026-12-25
- No formal security audit, per the project | repository docs | read 2026-12-25
- Peer-to-peer, workflow replay, generated tools and Modelica are labelled experimental | README | read 2026-12-25
- No privacy policy or imprint found (taskyon.space returns the app shell; xyntopia.com pages 404) | https://taskyon.space, https://xyntopia.com | read 2026-12-25
## 3. Reasons for care
- Browser storage can be lost when site data is cleared | storage-and-security.md | read 2026-12-25
- Fully local operation needs a local model endpoint and local tools | public/docs/user/capabilities-and-limits.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- LibreChat: self-hosted multi-provider chat for several users | /power-local-llm/librechat-review
- Open WebUI: browser chat interface for local models | /local-llms/open-webui-review
- Agent Zero: autonomous agent framework | /power-local-llm/agent-zero-review
## 5. What our page adds
- Default provider, local setup catch and storage facts in one place.
