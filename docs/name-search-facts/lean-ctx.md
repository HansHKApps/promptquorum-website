# LeanCTX (read for /power-local-llm/lean-ctx-review)

## 1. Not said up front
- Runtime telemetry is on by default since 3.11.0; in MCP-only or hook-only use the first batch can be sent before the notice is seen | https://leanctx.com/privacy | read 2026-12-25
- Agents can by default read other projects below the home folder and write only in the active one | https://github.com/yvgude/lean-ctx#readme | read 2026-12-25
- With a Claude Pro or Max login requests go directly to Anthropic, not through the proxy | https://github.com/yvgude/lean-ctx/blob/main/docs/reference/05-advanced.md | read 2026-12-25
- Cloud plans are paid (14-day trial); connected machines upload usage metrics by default | https://leanctx.com/privacy | read 2026-12-25
## 2. Known problems
- 21 published security advisories, 8 high, latest patched in 3.12.10 | https://github.com/yvgude/lean-ctx/security/advisories | read 2026-12-25
## 3. Reasons for care
- Access controls cover only calls through LeanCTX and are not an OS sandbox | https://github.com/yvgude/lean-ctx#readme | read 2026-12-25
- Maker publishes no general savings percentage | https://github.com/yvgude/lean-ctx#readme | read 2026-12-25
## 4. Alternatives (and when each is better)
- Headroom: compressing model input | /power-local-llm/headroom-review
- Repomix: packing a repository into one file | /power-local-llm/repomix-review
- claude-mem: capturing coding sessions | /power-local-llm/claude-mem-review
## 5. What our page adds
- Telemetry, default read scope and published advisories on the first screen, with the commands to change them.
