# Inkeep Agents (read for /power-local-llm/inkeep-agents-review)

## 1. Not said up front
- The licence is Elastic License 2.0 plus Supplemental Terms; the terms bar offering an "Agent Builder" that lets third parties (customers, developers, community users) create or manage their own agents | https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md | read 2026-12-25
- The create-agents setup wizard offers Anthropic, OpenAI, Google, Azure or skip (mock provider); no local-model choice | https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts | read 2026-12-25
- Local servers go through the "custom OpenAI-compatible" provider with a base URL | https://docs.inkeep.com/typescript-sdk/models | read 2026-12-25
- docker-compose.yml pins images at 0.80.4; npm packages are at 0.81.1 (18 November 2026); newest GitHub release entry is v0.68.4 (15 April 2026) | https://github.com/inkeep/agents/blob/main/docker-compose.yml , https://www.npmjs.com/package/@inkeep/agents-cli , https://github.com/inkeep/agents/releases | read 2026-12-25
- SSO, RBAC, audit logs, PII removal, managed RAG, source ingestion, Slack/Discord/Teams and support integrations are listed as Enterprise only | https://docs.inkeep.com/pricing | read 2026-12-25

## 2. Known problems
- User report (open): failed summarizer call replaces conversation history with a placeholder | https://github.com/inkeep/agents/issues/3586 | read 2026-12-25
- User report (open): database migration fails on a fresh project | https://github.com/inkeep/agents/issues/3585 | read 2026-12-25
- User report (open): authentication bypass in development and test mode; not reproduced, not checked against later code | https://github.com/inkeep/agents/issues/3024 | read 2026-12-25
- We found no Ollama guide: a repository code search for "ollama" matched only one tool config file | GitHub code search | read 2026-12-25

## 3. Reasons for care
- Prompts go to whichever model provider is configured; with AI_GATEWAY_API_KEY set, Anthropic, OpenAI and Google models route through Vercel AI Gateway | https://docs.inkeep.com/typescript-sdk/models | read 2026-12-25
- Sentry (API and Visual Builder) and PostHog (Visual Builder) start in the source only when a DSN or key is set; published images not inspected | https://github.com/inkeep/agents/blob/main/agents-api/src/sentry.ts , agents-manage-ui/src/contexts/posthog.tsx | read 2026-12-25
- The privacy policy (last updated 2 October 2023) does not mention self-hosted software | https://inkeep.com/policies/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Langflow (MIT) when others must build their own flows and a permissive licence is needed; Flowise (Apache 2.0); Dify (Modified Apache 2.0); Sim (Apache-2.0, enterprise parts separate) | PromptQuorum directory records and reviews | read 2026-12-25

## 5. What our page adds
- Licence limits, local-model path, version mismatch and Enterprise-only list in one place, with comparison to four builders.

Freshness: last substantive commit 2026-12-25 (ac5e125e, agents-api). HQ: US, Inkeep, Inc. (https://inkeep.com/policies/terms-of-service; privacy policy names no address beyond "San Francisco").
