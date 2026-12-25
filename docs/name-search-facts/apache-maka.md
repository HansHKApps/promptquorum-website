# Apache Maka (read for /power-local-llm/apache-maka-review)

## 1. Not said up front
- 0.3.0 macOS app is ad-hoc signed, has no stapled notarization ticket and is rejected by Gatekeeper (spctl) | inspected Maka-0.3.0-macos-arm64.dmg from https://github.com/apache/maka/releases/tag/v0.3.0-incubating (SHA-256 matched SHA256SUMS.txt) | read 2026-12-25
- 0.3.0 Windows setup.exe has an empty Authenticode certificate table | same release | read 2026-12-25
- The words Baka, Feishu, DingTalk and Weixin do not appear in the 0.3.0 source; the channel-* plugins exist on main only | https://github.com/apache/maka/tree/v0.3.0-incubating/plugins/application vs https://github.com/apache/maka/tree/main/plugins/application | read 2026-12-25
- Installers are convenience builds; the official ASF release is the signed source archive | https://maka.apache.org/en/downloads/ | read 2026-12-25
- iOS is listed on the site; downloads page offers only a nightly .ipa | https://maka.apache.org/en/downloads/ | read 2026-12-25

## 2. Known problems
- Open issue: a conversation can fail on every turn if the summary after a context overflow fails | https://github.com/apache/maka/issues/7111 | read 2026-12-25 (user report)
- Open issue: OpenAI-compatible Chat sends image tool results as text base64 | https://github.com/apache/maka/issues/5277 | read 2026-12-25 (user report)
- Open proposal to sign and notarize macOS nightlies; says builds stay ad-hoc without the secrets | https://github.com/apache/maka/issues/8316 | read 2026-12-25

## 3. Reasons for care
- Full access disables isolation and permits Computer Use without further application, browser or audio consent; default chat sandbox mode is workspace-write | source at tag 0.3.0, plugins/agent/api/src/contract/permissions.rs and plugins/agent/facts/src/configuration/policy.rs | read 2026-12-25
- stdio MCP servers run under the host account outside session filesystem sandboxes; plugins and MCP servers are trusted extensions | https://github.com/apache/maka/blob/main/SECURITY.md | read 2026-12-25
- Incubating project, not yet fully endorsed by the ASF | https://github.com/apache/maka/blob/main/DISCLAIMER | read 2026-12-25
- Cloud providers receive what you send them; we found no telemetry statement in README, SECURITY.md or the website | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenWork: desktop agent on OpenCode with local models through Ollama | /power-local-llm/openwork-review
- Goose: Apache-2.0 agent under the Linux Foundation | /power-local-llm/goose-review
- Agent Zero: Docker-based autonomous agent with Ollama/LM Studio | /power-local-llm/agent-zero-review

## 5. What our page adds
- Signature check of the downloadable files, release-versus-website comparison, plain setup notes for local models.
