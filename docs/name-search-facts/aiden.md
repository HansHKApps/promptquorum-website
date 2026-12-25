# Aiden (read for /power-local-llm/aiden-review)

## 1. Not said up front
- docs/INSTALLATION.md still shows `npm install -g aiden`; that npm name is an unrelated package (ebeloded/aiden 0.0.3). The project publishes `aiden-runtime`. | https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md, https://www.npmjs.com/package/aiden | read 2026-12-25
- v4.22.0 ships as an npm runtime for Windows x64 (Node 20/22); no desktop installer; native Linux/macOS are separate tracks. | https://github.com/taracodlabs/aiden/releases/tag/v4.22.0 | read 2026-12-25

## 2. Known problems
- Open issue 94 (user report, 2026-07, v4.14.3): Ollama-only setup rejected for lacking a cloud API key. Current state not checked. | https://github.com/taracodlabs/aiden/issues/94 | read 2026-12-25

## 3. Reasons for care
- Reads/writes files, runs shell commands, operates applications (README disclaimer). | https://github.com/taracodlabs/aiden | read 2026-12-25
- Advisory GHSA-gr4q-897j-4hcm: SSRF guard bypass, >=4.0.0 <4.21.3, fixed in 4.21.3. | https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm | read 2026-12-25
- Privacy policy text (effective 2026-04-01, jurisdiction India): no conversations, files, analytics or telemetry collected. | https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js | read 2026-12-25
- Cloud models receive conversation and tool context. | Workbench privacy screenshot and docs/guided-start.md in the repository | read 2026-12-25

## 4. Alternatives (and when each is better)
- goose: terminal and desktop agent. OpenHands: software development. | PromptQuorum reviews | read 2026-12-25

## 5. What our page adds
- Package-name mismatch, platform status, data statements in one place.
