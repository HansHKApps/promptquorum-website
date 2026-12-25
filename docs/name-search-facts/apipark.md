# APIPark (read for /power-local-llm/apipark-review)

## 1. Not said up front
- Quick-start script sets fixed MySQL, Redis and InfluxDB passwords in the file and publishes ports 33306, 6379, 8086 | https://download.apipark.com/install/quick-start.sh | read 2026-12-25
- Containers started with --privileged=true | https://download.apipark.com/install/quick-start.sh | read 2026-12-25
- Latest release is tagged beta | https://github.com/APIParkLab/APIPark/releases/tag/v1.9.8-beta | read 2026-12-25

## 2. Known problems
- User reports, open, no maintainer reply seen, unverified by us: team role self-escalation | https://github.com/APIParkLab/APIPark/issues/462 | read 2026-12-25
- Catalogue subscribe missing ownership check (user report, open) | https://github.com/APIParkLab/APIPark/issues/463 | read 2026-12-25
- Application authorization records mutable by other apps (user report, open) | https://github.com/APIParkLab/APIPark/issues/465 | read 2026-12-25

## 3. Reasons for care
- No privacy policy or imprint found on apipark.com | https://apipark.com/en/ | read 2026-12-25
- Docs minimum 2 CPU cores, 4 GB RAM, 200 GB disk, MySQL, Redis, InfluxDB | https://docs.apipark.com/docs/deploy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Higress (Kubernetes/Envoy), New API (AGPL, keys and quotas), Kong Gateway | existing PromptQuorum pages

## 5. What our page adds
- The install script defaults on the first screen, with what to change.
