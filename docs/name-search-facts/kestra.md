# Kestra (read for /power-local-llm/kestra-review)

## 1. Not said up front
- Open-source instance with no AI provider uses a Kestra-hosted free Copilot tier; prompts, flow YAML and tool results (may include execution logs) go to api.kestra.io | https://kestra.io/docs/develop-with-ai/ai-copilot | read 2026-12-25
- Anonymous usage reporting (server and UI) on by default, two separate switches | https://kestra.io/docs/administrator-guide/usage | read 2026-12-25
## 2. Known problems
- Security advisories published Oct-Dec 2026 with patched versions (e.g. GHSA-f9fr-gp36-h528, patched 2.0.8) | https://github.com/kestra-io/kestra/security/advisories | read 2026-12-25
## 3. Reasons for care
- Fresh install without basic-auth credentials leaves the setup page publicly reachable | https://kestra.io/docs/security-hardening | read 2026-12-25
- Quick-start command runs as root and mounts the Docker socket | https://github.com/kestra-io/kestra#readme | read 2026-12-25
- Privacy policy covers the website (Kestra Technologies, La Madeleine, France) | https://kestra.io/privacy-policy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Dagu: single binary, no external database. n8n: node canvas. Activepieces: chat-built flows and app connectors (see their reviews).
## 5. What our page adds
- Data flow of Copilot and usage reporting, defaults to change, hardware floor (2 vCPU / 4 GiB, https://kestra.io/docs/installation) in one place
