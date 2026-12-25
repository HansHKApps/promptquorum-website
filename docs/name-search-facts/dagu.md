# Dagu (read for /power-local-llm/dagu-review)

## 1. Not said up front
- SSO, RBAC, audit logging, incident routing and offline licenses need a Team or Pro license (Team $50/mo) | https://dagu.sh/pricing | read 2026-12-25
- A run on a worker cannot use a model connection with a loopback address such as the default of the ollama preset | llms-full.txt at v2.31.1 | read 2026-12-25
- Update check is on by default (check_updates) | internal/cmn/config/loader.go | read 2026-12-25
## 2. Known problems
- Dagu Desktop is labelled beta | https://github.com/dagucloud/dagu README | read 2026-12-25
- Security advisories published for older versions; newest ones patched in 2.29.1 | https://github.com/dagucloud/dagu/security/advisories | read 2026-12-25
## 3. Reasons for care
- Workflows run shell commands; mounting the Docker socket grants control of the host daemon | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- n8n, Activepieces, Langflow, Sim (visual app/AI flow builders) | PromptQuorum reviews
## 5. What our page adds
- Free vs paid line and the local-model setup limits in one place.
