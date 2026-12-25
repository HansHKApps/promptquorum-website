# MindRoom (read for /power-local-llm/mindroom-review)

## 1. Not said up front
- In the quick start and macOS app, agents run on your computer while the hosted mindroom.chat Matrix server relays their chat messages. | https://docs.mindroom.chat/installation/macos-app/ | read 2026-12-25
- A homeserver operator can access plaintext message content in unencrypted rooms; end-to-end encryption is opt-in. | https://docs.mindroom.chat/privacy/ | read 2026-12-25

## 2. Known problems
- Local inference in the macOS app currently supports text and tool calls, with an 8,192-token context. | https://docs.mindroom.chat/installation/macos-app/ | read 2026-12-25

## 3. Reasons for care
- A worker container is the only security boundary between an agent and the runtime. | https://docs.mindroom.chat/architecture/security-posture/ | read 2026-12-25
- Subscription logins such as Codex are offered; users should check provider terms. | https://github.com/mindroom-ai/mindroom | read 2026-12-25

## 4. Alternatives (and when each is better)
- Moltis: when a single agent server with its own web interface is enough. | /power-local-llm/moltis-review | read 2026-12-25
- QwenPaw: when a personal assistant with a built-in local runtime is wanted. | /power-local-llm/qwenpaw-review | read 2026-12-25
- OpenAgent: when a single self-hosted binary with a document knowledge base is wanted. | /power-local-llm/openagent-review | read 2026-12-25

## 5. What our page adds
- States which part of the quick start is local and which goes through a hosted server. | https://docs.mindroom.chat/installation/macos-app/ | read 2026-12-25
