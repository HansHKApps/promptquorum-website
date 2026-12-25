# Inference Gateway (read for /power-local-llm/inference-gateway)

## 1. Not said up front
- AUTH_ENABLED defaults to false | https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md | read 2026-12-25
- Container image sets SERVER_HOST=0.0.0.0 (binary default 127.0.0.1) | https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser | read 2026-12-25
- Default Ollama URL is http://ollama:8080/v1 | https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md | read 2026-12-25

## 2. Known problems
- Routing is round-robin only; retries, fallbacks, circuit breaking deferred | https://docs.inference-gateway.com/model-routing/ | read 2026-12-25

## 3. Reasons for care
- Published Docker ports are reachable from outside unless bound to 127.0.0.1 | https://docs.docker.com/engine/network/port-publishing/ | read 2026-12-25
- Cloud providers receive the prompts | https://github.com/inference-gateway/inference-gateway | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM: fallbacks and cost tracking | /power-local-llm/litellm-review
- Plano: agent routing | /power-local-llm/plano-review
- ClawRouter: per-request model choice | /power-local-llm/clawrouter-review

## 5. What our page adds
- Default-exposure facts in one place before deployment.
