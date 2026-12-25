# Tater (read for /power-local-llm/tater-review)

## 1. Not said up front
- Mac app needs Apple Silicon and macOS 15 or newer | https://taterassistant.com (macOS section) | read 2026-12-25
- Tater Dual decision router is on by default, English only; first download about 108 MB; turn off under Decision Router if you speak another language | https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md (Decision routing) | read 2026-12-25
- Media models are large downloads: FastWan 2.2 5B 9.7 GB, LTX-2.3 Distilled 28 GB | https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md (Video generation) | read 2026-12-25
- Licence AGPL-3.0; the Tater name and logo are trademarks of Tater Totterson AI LLC (US application pending), forks must drop the name | https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md | read 2026-12-25
## 2. Known problems
- Password setup and login work over HTTP on the local network; HTTP is not encrypted, use HTTPS or a VPN outside the home; passkeys need a stable trusted HTTPS hostname | https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md | read 2026-12-25
- Docker uses host networking and port 8501 | https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md | read 2026-12-25
- Amazon Echo support is for "supported, unlocked" devices with Tater Echo Firmware; Atom Echo is experimental | https://github.com/TaterTotterson/Tater (README, voice satellites) | read 2026-12-25
## 3. Reasons for care
- Voice satellites and phone app use microphones; recording people in a home can need consent locally; review carries a not-legal-advice note | https://github.com/TaterTotterson/Tater (README) and https://taterassistant.com/privacy/mobile/index.html | read 2026-12-25
- Optional downloaded integrations (web search providers such as Brave) and Verba skills are separate downloads | https://taterassistant.com/integrations/index.html | read 2026-12-25
- Maker: Tater Totterson AI LLC named in the trademark policy; no address or country found: no HQ flag | https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md | read 2026-12-25
- Mobile app privacy policy (effective 2026-08-23): no hosted account, ads or analytics; push through Apple Push Notification service or Firebase Cloud Messaging | https://taterassistant.com/privacy/mobile/index.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Home Assistant Assist (voice assistant built into Home Assistant, Apache-2.0) | /power-local-llm/home-assistant-assist-review | read 2026-12-25
- MindRoom (agents in Matrix chats, Apache-2.0) | /power-local-llm/mindroom-review | read 2026-12-25
- Hermes One (desktop app for Hermes Agent, MIT) | /power-local-llm/hermes-desktop-review | read 2026-12-25
## 5. What our page adds
- Plain-HTTP login, platform limits, English-only router and download sizes in one place, privacy statements attributed, alternatives; no hands-on testing.
