# Kong Gateway (read for /power-local-llm/kong-gateway-review)

## 1. Not said up front
- Latest open-source release is 3.9.5 while Enterprise 3.17 is listed as supported | https://developer.konghq.com/gateway/version-support-policy/ | read 2026-12-25
- The open-source ai-proxy schema has no "ollama" provider; Ollama goes through llama2 with llama2_format ollama | https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua | read 2026-12-25
- AI Proxy Advanced (multi-model load balancing) needs an AI licence | https://developer.konghq.com/plugins/ai-proxy-advanced/ | read 2026-12-25

## 2. Known problems
- Documentation for newer versions lists providers and features the open-source build may not have | https://developer.konghq.com/gateway/version-support-policy/ | read 2026-12-25

## 3. Reasons for care
- admin_gui_listen defaults to 0.0.0.0 and anonymous_reports is on | https://github.com/Kong/kong/blob/master/kong.conf.default | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM: model-API gateway with cost tracking | /power-local-llm/litellm-review | read 2026-12-25
- Bifrost: OpenAI-compatible gateway for cloud and local | /power-local-llm/bifrost-review | read 2026-12-25
- Higress: AI gateway on Istio and Envoy | /power-local-llm/higress-review | read 2026-12-25

## 5. What our page adds
- What the open-source build includes for local models and how Ollama is configured in it.
