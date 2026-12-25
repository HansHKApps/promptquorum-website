# LangWatch (read for /power-local-llm/langwatch-review)

## 1. Not said up front
- Without a paid plan or license retention is the 49-day default and cannot be changed | https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx | read 2026-12-25
- SSO, RBAC, SCIM, audit logs need an Enterprise license | https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx | read 2026-12-25
## 2. Known problems
- We checked open issues only by title; nothing is claimed from them.
## 3. Reasons for care
- Daily usage report with optional email domains and hostname; DISABLE_USAGE_STATS=true | docs/self-hosting/data-and-telemetry.mdx | read 2026-12-25
- Compose falls back to published ClickHouse/Postgres passwords when unset; app on 5560 listens on all interfaces | docs/self-hosting/deployment/docker-compose.mdx | read 2026-12-25
## 4. Alternatives (and when each is better)
- Langfuse, Arize Phoenix, Opik, Helicone (see their reviews on this site)
## 5. What our page adds
- Retention limit, usage report, default passwords and editions in one place
