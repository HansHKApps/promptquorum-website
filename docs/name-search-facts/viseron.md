# Viseron (read for /power-local-llm/viseron-review)

## 1. Not said up front
- Login disabled by default; not audited by security experts | https://viseron.netlify.app/docs/documentation/configuration/authentication | read 2026-12-25
- Runs exclusively in Docker; RAM intensive; RPi not advised without Coral | https://viseron.netlify.app/docs/documentation/installation | read 2026-12-25
## 2. Known problems
- 3.7.0 stops publishing the Raspberry Pi 3 image and removes the old ptz component | https://github.com/roflcoopter/viseron/releases/tag/v3.7.0 | read 2026-12-25
- YOLO component: limited testing, models not installed by default | https://viseron.netlify.app/components-explorer/components/yolo/ | read 2026-12-25
## 3. Reasons for care
- Notification components (Telegram, Discord) send alerts to those services.
## 4. Alternatives (and when each is better)
- Frigate: detection-first recorder. ZoneMinder: long-running Linux recorder. Scrypted: HomeKit. Blue Iris: Windows without Docker.
## 5. What our page adds
- Login default, Docker-only, hardware advice, comparison.
