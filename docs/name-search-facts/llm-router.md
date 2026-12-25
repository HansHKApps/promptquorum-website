# LLM Router by radlab-dev-group (read for /power-local-llm/llm-router-review)

## 1. Not said up front
- LLM_ROUTER_AUTH_ENABLED=false by default: all endpoints accessible without authentication | https://github.com/radlab-dev-group/llm-router#readme | read 2026-12-25
- LLM_ROUTER_FORCE_MASKING default False | .../llm_router_api/docs/ENV_DEFINITIONS.md | read 2026-12-25
## 2. Known problems
- Docker examples use image tag rc1 | .../llm_router_api/docs/INSTALLATION.md | read 2026-12-25
## 3. Reasons for care
- run-rest-api-gunicorn.sh (Docker CMD) sets host 0.0.0.0; documented default is localhost | .../docker/Dockerfile, .../run-rest-api-gunicorn.sh | read 2026-12-25
- LLM_ROUTER_VERBOSE logs raw unmasked params | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM (broad providers), ClawRouter (agent routing), Plano (Envoy data plane) | PromptQuorum reviews
## 5. What our page adds
- Default-setting check before exposure; comparison with three gateways.
