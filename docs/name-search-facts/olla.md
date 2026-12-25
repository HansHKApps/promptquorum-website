# Olla (read for /power-local-llm/olla-review)

## 1. Not said up front
- No built-in authentication and no TLS handling; use a reverse proxy. | https://thushan.github.io/olla/configuration/practices/security/ | read 2026-12-25
- The container configuration changes the bind host to 0.0.0.0 and widens dashboard access to private ranges. | https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh | read 2026-12-25
- Status, health, metrics and version routes are not behind the dashboard access policy (open); `gate_internal_api` is inert. | https://github.com/thushan/olla/issues/214 , https://github.com/thushan/olla/blob/main/config/config.yaml | read 2026-12-25

## 2. Known problems
- User report, open, on v0.0.28: model field sometimes not read, request misrouted. | https://github.com/thushan/olla/issues/220 | read 2026-12-25
- User report, open, on v0.2.0: llama.cpp endpoints do not report max context length. | https://github.com/thushan/olla/issues/288 | read 2026-12-25

## 3. Reasons for care
- With default retry settings a POST can run on a second backend. | https://github.com/thushan/olla/releases/tag/v0.2.0 | read 2026-12-25
- Docker publishes ports to all host addresses by default. | https://docs.docker.com/engine/network/port-publishing/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM: many cloud APIs behind one gateway. ClawRouter: cost-based model choice. Plano: agent applications. | PromptQuorum tiles and reviews

## 5. What our page adds
- Login, Docker exposure, status routes and retry behaviour in one place, with the port-binding fix.
