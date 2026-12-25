# Maxun (read for /power-local-llm/maxun-review)

## 1. Not said up front
- Sample configuration sets MAXUN_TELEMETRY=true | https://github.com/getmaxun/maxun/blob/develop/ENVEXAMPLE | read 2026-12-25
- Events go to PostHog (us.i.posthog.com); headers and cookies in scrapeOptions are redacted | https://github.com/getmaxun/maxun/blob/develop/server/src/utils/analytics.ts | read 2026-12-25
- SDK robot creation events carry robot_meta and recording; crawl creation carries the URL | https://github.com/getmaxun/maxun/blob/develop/server/src/api/sdk.ts | read 2026-12-25
- Stealth, proxy rotation, captcha bypass, monitoring alerts are cloud only | https://docs.maxun.dev/cloud-vs-oss | read 2026-12-25

## 2. Known problems
- The sample production compose file has no browser service; it must be added | https://docs.maxun.dev/self-host | read 2026-12-25

## 3. Reasons for care
- Root docker-compose.yml publishes PostgreSQL and MinIO ports on all interfaces | https://github.com/getmaxun/maxun/blob/develop/docker-compose.yml | read 2026-12-25
- Sample file contains fixed secrets | https://github.com/getmaxun/maxun/blob/develop/ENVEXAMPLE | read 2026-12-25
- Country: Mumbai, India; Indian law | https://www.maxun.dev/privacy , https://www.maxun.dev/terms | read 2026-12-25

## 4. Alternatives (and when each is better)
- Firecrawl (API first), Browser Use (agent in a browser) | /power-local-llm reviews

## 5. What our page adds
- Telemetry setting and its contents on the first screen.
