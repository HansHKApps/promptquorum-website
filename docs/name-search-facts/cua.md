# Cua (read for /power-local-llm/cua-review)

## 1. Not said up front
- Default "standard" permission mode runs input, recording and validated file transfer without prompts | https://cua.ai/docs/cua-driver/guides/permissions | read 2026-12-25
- Telemetry is on by default | https://cua.ai/docs/cua-driver/guides/operate | read 2026-12-25
- Cua Spaces is in maintenance mode | https://github.com/trycua/cua#readme | read 2026-12-25
## 2. Known problems
- Linux Wayland gaps; KDE and Hyprland experimental | https://cua.ai/docs/cua-driver/concepts/platform-support | read 2026-12-25
## 3. Reasons for care
- Deprecated cuabot has known security issues; do not run it | https://github.com/trycua/cua#readme | read 2026-12-25
- Two high advisories for deprecated cua-agent, patched 0.9.1 | https://github.com/trycua/cua/security/advisories | read 2026-12-25
- Unrestricted mode gives no protection against prompt injection | https://cua.ai/docs/cua-driver/guides/permissions | read 2026-12-25
- Parts FSL-1.1-MIT; optional perception extension includes an AGPL-3.0 model | https://github.com/trycua/cua#licensing | read 2026-12-25
- Spaces relay can read traffic in transit, does not store it | https://cua.ai | read 2026-12-25
## 4. Alternatives (and when each is better)
- Browser Use (browser only), usecomputer (screen/input CLI), Open Interpreter (code on your machine) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- Permissions, telemetry, licences and advisories in one place.
