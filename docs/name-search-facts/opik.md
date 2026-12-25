# Opik (read for /power-local-llm/opik-review)

## 1. Not said up front
- Self-hosted Opik has all features but no user management | https://www.comet.com/docs/opik/self-host/overview | read 2026-12-25
- Daily anonymous usage report is on by default; OPIK_USAGE_REPORT_ENABLED=false | https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx | read 2026-12-25
- Docker Compose install is not meant for production | https://www.comet.com/docs/opik/self-host/local_deployment | read 2026-12-25
## 2. Known problems
- GHSA-5mc6-2qfj-59cg (high): unsandboxed jinja2 prompt rendering in SDKs before 2.2.123 | https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg | read 2026-12-25
- Further medium/low advisories fixed in 2.2.68 to 2.2.147 | https://github.com/comet-ml/opik/security/advisories | read 2026-12-25
## 3. Reasons for care
- Anyone who can reach an unauthenticated self-hosted API can create or edit prompts | https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg | read 2026-12-25
- Cloud free tier retains data 60 days; services hosted in the United States | https://www.comet.com/site/pricing/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Langfuse for traces and prompts; Agenta for shared agents; Torrix for spend caps | https://www.promptquorum.com/directory | read 2026-12-25
## 5. What our page adds
- Puts the missing user management on the first screen | https://www.comet.com/docs/opik/self-host/overview | read 2026-12-25
