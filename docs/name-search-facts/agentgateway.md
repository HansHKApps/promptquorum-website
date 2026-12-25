# Agentgateway (read for /power-local-llm/agentgateway-review)

## 1. Not said up front
- Release 1.8.1 and 1.9.0-alpha.1 ship macOS for Apple silicon only; no darwin-amd64 asset although the install script lists the platform | https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1 ; https://agentgateway.dev/install | read 2026-12-25

## 2. Known problems
- Security advisories are published (newest seen 2026-12-01) | https://github.com/agentgateway/agentgateway/security/advisories | read 2026-12-25

## 3. Reasons for care
- The documented Ollama configuration sets no authentication; admin address on 15000 is loopback-only | https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/ ; .../documentation/setup/ui/launch-ui/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM (many provider APIs, cost tracking), Plano (Envoy, routing), Olla (small failover balancer), Inference Gateway (one address for cloud and local) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Intel Mac gap, open-port point and alternatives, in 9 languages.
