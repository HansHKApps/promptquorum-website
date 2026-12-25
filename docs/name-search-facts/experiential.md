# Experiential (read for /power-local-llm/experiential-review)

## 1. Not said up front
- Free hosted plan content may be licensed or sold in de-identified form and this cannot be switched off at account level; self-hosted gateway traffic is not processed. | https://www.experientiallabs.ai/terms | read 2026-12-25
- Telemetry (PostHog) is on by default; `exp config telemetry disable` turns it off. | https://github.com/experientiallabs/experiential#readme | read 2026-12-25
- The desktop app is labelled beta and requires an Experiential account sign-in. | https://github.com/experientiallabs/experiential#readme | read 2026-12-25

## 2. Known problems
- Desktop app is beta; builds listed for Apple Silicon macOS and x64 Linux. | https://github.com/experientiallabs/experiential/releases | read 2026-12-25

## 3. Reasons for care
- The provider reference documents connections that use consumer subscription plans and rotating pools; check each provider's terms. | https://github.com/experientiallabs/experiential/blob/main/docs/reference/providers.md | read 2026-12-25
- `exp capture` (experimental, macOS) sends traces to the hosted platform. | https://github.com/experientiallabs/experiential#readme | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM, when a widely used Python proxy is preferred. | /power-local-llm/litellm-review | read 2026-12-25
- Bifrost, when a Go gateway is preferred. | /power-local-llm/bifrost-review | read 2026-12-25
- Inference Gateway, when a small self-hosted gateway is enough. | /power-local-llm/inference-gateway-review | read 2026-12-25

## 5. What our page adds
- Separates the data terms of the self-hosted gateway from those of the free hosted plan, before install. | https://www.experientiallabs.ai/terms | read 2026-12-25
