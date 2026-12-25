# Usertour (read for /power-local-llm/usertour-review)

## 1. Not said up front
- Self-hosted Community Edition is MIT and free to run in production, but removing Usertour branding, SSO, audit log and two-factor authentication need a Business or Enterprise license. | https://docs.usertour.io/open-source/business-enterprise.md | read 2026-12-25
- Self-hosted AI translation uses your own provider: AI_PROVIDER anthropic (default, default model claude-opus-4-8), openai-compatible (needs AI_BASE_URL, key optional) or bedrock. | https://docs.usertour.io/open-source/env | read 2026-12-25
- The docs name no local model server. Source code: the openai-compatible path requires the gateway to support structured outputs. | https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts | read 2026-12-25
- On Cloud, AI translation is limited to paid plans (source code comment and check). | https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts | read 2026-12-25

## 2. Known problems
- Docs do not recommend the all-in-one Docker Compose setup for production; they advise separate Redis and PostgreSQL plus the Docker Hub image. | https://docs.usertour.io/open-source/self-hosting/ | read 2026-12-25
- Open user report: a flow not working on Safari 17.7 (issue 241, opened 2025-11-18). | https://github.com/usertour/usertour/issues/241 | read 2026-12-25
- Open user report: a self-hosted install asked to upgrade when adding team members (issue 583, opened 2026-10-19); current code skips the limit outside cloud mode. | https://github.com/usertour/usertour/issues/583 | read 2026-12-25
- The MCP endpoint is labelled beta. | https://docs.usertour.io/api-reference-v2/mcp | read 2026-12-25

## 3. Reasons for care
- The compose file sets the Postgres password to "postgres" and .env.example sets JWT_SECRET=test; change both before exposing an instance. | https://github.com/usertour/usertour/blob/main/docker-compose.yml , https://github.com/usertour/usertour/blob/main/.env.example | read 2026-12-25
- Enterprise-licensed code is in the same repository and may only be used in production with a subscription. | https://github.com/usertour/usertour/blob/main/LICENSE.enterprise | read 2026-12-25
- Terms of Service: Usertour Inc., governed by Colorado law. | https://www.usertour.io/terms | read 2026-12-25

## 4. Alternatives (and when each is better)
- No other user-onboarding tool is reviewed in our directory. ToolJet, Budibase and NocoBase are self-hosted app builders, a different job.

## 5. What our page adds
- The licence line between Community and paid, the self-hosted AI setup and its limits, and the two default secrets to change.
