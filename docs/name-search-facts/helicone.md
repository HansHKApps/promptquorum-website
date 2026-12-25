# Helicone (read for /power-local-llm/helicone-review)

## 1. Not said up front
- The all-in-one image runs the dashboard and Jawn API only; the /v1/gateway/* routes were removed | https://docs.helicone.ai/getting-started/self-host/docker | read 2026-12-25
- The quick-start command has no volume flags; recreating the container can discard data | https://docs.helicone.ai/getting-started/self-host/docker | read 2026-12-25
- The website says Helicone is now part of Experiential Labs | https://www.helicone.ai | read 2026-12-25

## 2. Known problems
- The port table on the self-host page still mentions an LLM proxy, contradicting the text | https://docs.helicone.ai/getting-started/self-host/docker | read 2026-12-25
- No tagged GitHub release since 2025-08-21 | https://github.com/Helicone/helicone/releases | read 2026-12-25

## 3. Reasons for care
- No email service; users are verified by database command | https://docs.helicone.ai/getting-started/self-host/docker | read 2026-12-25

## 4. Alternatives (and when each is better)
- Langfuse: tracing, evals and prompt management | /power-local-llm/langfuse-review | read 2026-12-25
- Phoenix: single-process tracing and evals | /power-local-llm/phoenix-review | read 2026-12-25
- Opik: open-source evaluations by Comet | /power-local-llm/opik-review | read 2026-12-25

## 5. What our page adds
- What the self-hosted image does and does not do since the proxy routes were removed.
