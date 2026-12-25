# Linger (read for /power-local-llm/linger-review)

## 1. Not said up front
- Agents act with the user's authority; limits are server checks and approvals, not a sandbox | https://heylinger.com/docs/security/data-and-privacy | read 2026-12-25
- Automatic local-model plan needs Apple Silicon 16 GiB+ or NVIDIA 8 GiB+; Intel Macs unsupported; a runtime (Claude Code, Codex, Pi) is needed | https://heylinger.com/docs/install/desktop-app | read 2026-12-25
- License forbids third-party hosted service without written permission; web frontend logo must stay | https://github.com/simplexai-labs/linger/blob/main/LICENSE | read 2026-12-25
## 2. Known problems
- Website download page (dated 2026-12-02) still says installers are coming soon; release desktop-v0.2.8 ships them | https://heylinger.com/download | read 2026-12-25
- Windows installer unsigned; desktop app is Beta | https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8 | read 2026-12-25
- Full product acceptance on physical 8 and 12 GiB cards still pending (maker) | https://heylinger.com/docs/hardware/compatibility | read 2026-12-25
## 3. Reasons for care
- No telemetry of workspace content (maker); website loads Google Tag Manager; connected services send data out | https://heylinger.com/privacy | read 2026-12-25
- Repository created 2026-11-10 (young project) | https://github.com/simplexai-labs/linger | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenClaw, Hermes Agent (MIT, no added license conditions), Atomic Bot, Odysseus (self-hosted workspace) | directory records | read 2026-12-25
## 5. What our page adds
- Sandbox caveat, memory floor and license condition in one place
