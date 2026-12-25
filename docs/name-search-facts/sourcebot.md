# Sourcebot (read for /power-local-llm/sourcebot-review)

## 1. Not said up front
- Free Basic plan needs an activation code requested with an email address; without a valid license the deployment is restricted | https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide.md | read 2026-12-25
- Product telemetry and daily service ping cannot be switched off by environment variable | https://www.sourcebot.dev/privacy | read 2026-12-25
- Public repository holds docs-type files, schemas and tools, no application source | https://github.com/sourcebot-dev/sourcebot | read 2026-12-25

## 2. Known problems
- Privacy policy says blocking the ping does not affect the free tier; upgrade guide says 7 days without the license server means restricted mode | https://www.sourcebot.dev/privacy, https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide.md | read 2026-12-25
- docker-compose publishes port 3000 on all interfaces and ships placeholder secrets marked CHANGEME | https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml | read 2026-12-25

## 3. Reasons for care
- License agreement forbids reverse engineering and publishing comparative benchmarks; license service contact required | https://www.sourcebot.dev/terms | read 2026-12-25

## 4. Alternatives (and when each is better)
- Repomix: pack one repository into a file, no server | /power-local-llm/repomix-review
- CocoIndex: build your own indexing pipeline | /power-local-llm/cocoindex-review
- Sourcegraph Cody: enterprise-only, end of life announced | /power-local-llm/sourcegraph-cody-review

## 5. What our page adds
- Activation, telemetry, plan limits and the two diverging statements on offline behaviour in one place; no testing.
