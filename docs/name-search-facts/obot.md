# Obot (read for /power-local-llm/obot-review)

## 1. Not said up front
- With no LLM gateway provider, a valid licence and Enable Model Proxy on, the MCP server tester can use Obot's hosted model service, which receives the conversation, tool definitions and approved results | https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md and /installation/network-requirements.md | read 2026-12-25
- Update checks and model price refreshes contact Obot by default; air-gap mode stops it | https://docs.obot.ai/v0.30.0/installation/network-requirements.md | read 2026-12-25

## 2. Known problems
- Community limited to 100 users and 100 devices; enterprise sign-in providers need registration | https://docs.obot.ai/v0.30.0/enterprise/overview.md | read 2026-12-25
- Private network model addresses are refused unless allowed per provider | https://docs.obot.ai/v0.30.0/configuration/model-providers.md | read 2026-12-25

## 3. Reasons for care
- Docker quick start mounts the host Docker socket; README limits it to development, evaluation or trusted single tenant | https://github.com/obot-platform/obot | read 2026-12-25
- LLM gateway records requests and responses | same README | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM for a model gateway with broad provider coverage; Inference Gateway for a lean model gateway | promptquorum.com tiles

## 5. What our page adds
- The conditions under which the tester chat reaches a vendor-hosted model, next to the other outbound connections and the switches that stop them.
