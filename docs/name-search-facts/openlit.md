# OpenLIT (read for /power-local-llm/openlit-review)

## 1. Not said up front
- A new install seeds the account user@openlit.io / openlituser | https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js | read 2026-12-25
- Compose publishes ClickHouse on 9000/8123 with default password OPENLIT; NATS passwords are placeholders | https://github.com/openlit/openlit/blob/main/docker-compose.yml | read 2026-12-25
## 2. Known problems
- Open issues not reviewed; nothing is claimed from them.
## 3. Reasons for care
- Anonymous usage metrics to PostHog, on by default; Compose sets TELEMETRY_ENABLED "true" literally | docs/latest/openlit/developer-resources/anonymous-telemetry.mdx, docker-compose.yml | read 2026-12-25
- SDK captures prompt and completion content by default (capture_message_content) | docs/snippets/quickstart-observability.mdx | read 2026-12-25
## 4. Alternatives (and when each is better)
- Langfuse, Arize Phoenix, Opik, Helicone (see their reviews on this site)
## 5. What our page adds
- Default login, published ports, telemetry and content capture in one place
