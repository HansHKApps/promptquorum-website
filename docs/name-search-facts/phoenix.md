# Arize Phoenix (read for /power-local-llm/phoenix-review)

## 1. Not said up front
- Authentication is disabled by default | https://arize.com/docs/phoenix/self-hosting/features/authentication | read 2026-12-25
- Web UI collects basic analytics by default and loads some third-party scripts; PHOENIX_TELEMETRY_ENABLED=false | https://arize.com/docs/phoenix/self-hosting/security/privacy | read 2026-12-25
- Self-hosted trace data is not sent to Arize (maker statement) | same URL | read 2026-12-25

## 2. Known problems
- none read from a primary source in this run

## 3. Reasons for care
- Elastic License 2.0 bars offering it as a hosted or managed service | https://arize.com/docs/phoenix/self-hosting/license | read 2026-12-25
- PXI assistant needs model provider credentials; prompts go to the configured provider | https://arize.com/docs/phoenix/pxi | read 2026-12-25

## 4. Alternatives (and when each is better)
- Langfuse, Opik, MLflow: see our reviews.

## 5. What our page adds
- The two defaults, the offline switch and the license terms in one place.
