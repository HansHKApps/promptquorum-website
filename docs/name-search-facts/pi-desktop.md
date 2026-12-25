# PI-Desktop (read for /power-local-llm/pi-desktop-review)

## 1. Not said up front
- Plugin code runs with the user's operating-system privileges and is not fully capability-sandboxed. | https://docs.aiuo.net/privacy-policy (3.2) and https://docs.aiuo.net/plugin-development | read 2026-12-25
- A plugin with clipboard permission can read an in-memory history of copied text kept up to 30 days. | https://docs.aiuo.net/privacy-policy | read 2026-12-25
- Official plugin channel downloads send a hashed device identifier to plugins.aiuo.net. | https://docs.aiuo.net/privacy-policy | read 2026-12-25

## 2. Known problems
- Open issue 2743 (user report, 2026-12-03, version 0.24.0): Windows Smart App Control blocks an unsigned helper binary. | https://github.com/vastsa/PI-Desktop/issues/2743 | read 2026-12-25

## 3. Reasons for care
- Release workflow sets up signing for macOS only; download page says signed builds for all three systems. No file inspected. | https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml and https://www.aiuo.net/ | read 2026-12-25
- Policy says secrets are in encrypted local files; README and website say OS keychain. | https://docs.aiuo.net/privacy-policy and https://github.com/vastsa/PI-Desktop | read 2026-12-25
- LAN WebUI is plain HTTP (off by default); public access password grants access to the computer. | https://github.com/vastsa/PI-Desktop | read 2026-12-25
- We found no company, country or impressum on the pages read. | https://docs.aiuo.net/privacy-policy | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenCode, Terax, CodePilot: when no plugin platform is needed. | PromptQuorum reviews of each | read 2026-12-25

## 5. What our page adds
- Sandbox, signing, secret storage and remote access facts side by side, and a short comparison.
