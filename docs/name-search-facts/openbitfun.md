# OpenBitFun (read for /power-local-llm/openbitfun-review)

## 1. Not said up front
- The permission preset in the code defaults to FullAccess (code reading, not run) | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs | read 2026-12-25
- A project test asserts the default is full_access | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs | read 2026-12-25
- The bundled help page calls Ask the default, which disagrees with the code | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md | read 2026-12-25
- Same help page: accepting jobs from OpenBitFun and answering their approval requests are both on by default | same URL | read 2026-12-25
- Settings text: "Full access runs every tool call without asking, including commands that change this machine." | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts | read 2026-12-25
- Telemetry defaults to off in the config code | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs | read 2026-12-25

## 2. Known problems
- User report, open: approval prompts for read-only commands under automatic approval (1.0.11) | https://github.com/openBitFun/OpenBitFun/issues/3971 | read 2026-12-25
- User report, open: high GPU load on macOS (1.0.8) | https://github.com/openBitFun/OpenBitFun/issues/3733 | read 2026-12-25

## 3. Reasons for care
- Agents have file, terminal, Git, MCP and remote-control capabilities | https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md | read 2026-12-25
- Local and SSH/Docker work need no account; hosted services process account IDs, device registrations, public keys and routing metadata; no published price or SLA for the official relay | https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md | read 2026-12-25
- No privacy policy found on openbitfun.com (the /privacy path shows the home page) | https://openbitfun.com/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- opencode: documented local-model providers | /power-local-llm/opencode-review
- goose: Apache-2.0 agent with desktop and CLI | /power-local-llm/goose-review
- OpenHands: agent focused on software development | /power-local-llm/openhands-review

## 5. What our page adds
- The permission default read from the code, the disagreement with the help page, and the one setting to change. We found no local-model setup guide in the README.
