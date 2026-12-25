# Windmill (read for /power-local-llm/windmill-review)

## 1. Not said up front
- Localhost and private-network AI base URLs, including Ollama, are refused unless ALLOW_PRIVATE_AI_BASE_URLS is set on servers and workers | https://www.windmill.dev/docs/core_concepts/ai_generation | read 2026-12-25
- Official Community Edition images include proprietary, non-public code | https://github.com/windmill-labs/windmill/blob/main/LICENSE | read 2026-12-25
## 2. Known problems
- Default superadmin admin@windmill.dev / changeme stays active if the last setup step is skipped | https://www.windmill.dev/docs/advanced/self_host | read 2026-12-25
- High-severity DuckDB sandbox escape advisory, fixed in 1.782.0 | https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh | read 2026-12-25
## 3. Reasons for care
- Free edition limits: 50 users, 3 workspaces, 4 groups, run details 30 days at most, no audit logs | https://www.windmill.dev/pricing | read 2026-12-25
- Usage data is collected (version, base URL, counts, feature use); what the Minimal telemetry switch changes on the free edition was not confirmed | https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte | read 2026-12-25
- Reselling, managed service or embedding needs a commercial licence | https://github.com/windmill-labs/windmill/blob/main/LICENSE | read 2026-12-25
## 4. Alternatives (and when each is better)
- n8n for node-based automation with many connectors | https://www.promptquorum.com/power-local-llm/n8n-review | read 2026-12-25
- Activepieces for a simpler flow builder | https://www.promptquorum.com/power-local-llm/activepieces-review | read 2026-12-25
- Sim for a canvas aimed at AI agents | https://www.promptquorum.com/power-local-llm/sim-review | read 2026-12-25
## 5. What our page adds
- The private-address block as the first setup step for local models, with a narrow allow list | https://www.windmill.dev/docs/core_concepts/ai_generation | read 2026-12-25
- Default login and free edition limits in one place | https://www.windmill.dev/docs/advanced/self_host | read 2026-12-25
