# Nod (read for /power-local-llm/nod-review)

Publisher: n8n GmbH, Berlin, Germany (imprint and privacy policy) | https://n8n.io/imprint/ and https://n8n.io/legal/privacy/ | read 2026-12-25

## 1. Not said up front
- Usage sharing with n8n starts on for new owners (feature use, task types, failures, onboarding answers); conversation traces start off | https://nod.n8n.io/docs/trust/privacy/ | read 2026-12-25
- Managed app calls pass through n8n's connection service and Composio (Zero Data Retention for covered calls) | https://nod.n8n.io/docs/trust/privacy/ | read 2026-12-25
- A local model must support tool calls and have at least 64,000 tokens of context; the trust check uses the local model at its lowest reasoning setting by default | https://nod.n8n.io/docs/connect/local-models/ | read 2026-12-25
- Windows 11 x64 needs WSL 2, virtualization and 20 GB free disk for the local workspace; Linux is a Flatpak preview needing /dev/kvm | https://nod.n8n.io/docs/get-started/install-desktop/ | read 2026-12-25
## 2. Known problems
- Docs and README call it an early / research preview with rough edges and breaking changes | https://nod.n8n.io/docs/get-started/what-is-nod/ | read 2026-12-25
- The safety check is a model's judgement and can be wrong (maker's own statement) | README | read 2026-12-25
- Repository created 2026-09-25, so the project is three months old | GitHub API | read 2026-12-25
## 3. Reasons for care
- "Sign in with Claude" is experimental; docs say Anthropic has not approved Claude subscriptions inside third-party products | https://nod.n8n.io/docs/connect/models/ | read 2026-12-25
- The browser tries CAPTCHAs up to three times before handing the browser to the user | https://nod.n8n.io/docs/use/browser/ | read 2026-12-25
- Private content in screenshots can reach the model service | privacy page | read 2026-12-25
## 4. Alternatives (and when each is better)
- Hermes Agent: personal agent with desktop app and CLI | /power-local-llm/hermes-agent-review
- Agent Zero: autonomous agent via CLI or web UI | /power-local-llm/agent-zero-review
- Browser Use: Python library driving a browser for your own agent code | /power-local-llm/browser-use-review
## 5. What our page adds
- What leaves the computer, model requirements and install requirements in one place; neutral comparison with three alternatives. No testing.
