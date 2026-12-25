# ToolHive (read for /power-local-llm/toolhive-review)

## 1. Not said up front
- Needs Docker, Podman, Colima or Rancher Desktop (experimental) | https://docs.stacklok.com/toolhive/guides-ui/install | read 2026-12-25

## 2. Known problems
- Security advisories published 2026-12-11/14, one high | https://github.com/stacklok/toolhive/security/advisories | read 2026-12-25

## 3. Reasons for care
- Desktop Sentry telemetry on by default, can be disabled; CLI: thv config usage-metrics disable | https://docs.stacklok.com/toolhive | read 2026-12-25
- Network isolation covers HTTP/HTTPS for local servers | https://docs.stacklok.com/toolhive/guides-ui/network-isolation | read 2026-12-25

## 4. Alternatives (and when each is better)
- MCPHub (one dashboard/address), Agentgateway (also LLM traffic), LocalMCP (own Mac data) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Prerequisite, telemetry switches and client list together, in 9 languages.
