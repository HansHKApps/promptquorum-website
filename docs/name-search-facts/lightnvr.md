# lightNVR (read for /power-local-llm/lightnvr-review)

## 1. Not said up front
- Default docker-compose.yml starts only the recorder; no detector service | https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml | read 2026-12-25
- Default login admin/admin, listens on all interfaces | README | read 2026-12-25
## 2. Known problems
- Published debs target Debian sid; Trixie, Raspberry Pi OS, Ubuntu pointed to the container | docs/INSTALLATION.md | read 2026-12-25
## 3. Reasons for care
- Camera and licence plate recording is regulated in many places
- Separate paid cloud service by OpenSensor Engineering LLC (US) | https://lightnvr.com/legal | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate: detection-centred. ZoneMinder: long-standing. Viseron: component based.
## 5. What our page adds
- Detection setup step, first-login warning, comparison.
