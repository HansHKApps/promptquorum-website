# Capka (read for /power-local-llm/capka-review)

## 1. Not said up front
- The sandbox has no internet egress until an admin enables "Let code reach the internet" (`sandbox_network` is `none` out of the box), while the landing page says each chat computer goes online | https://github.com/LyoSU/capka/blob/master/SECURITY.md , https://capka.app | read 2026-12-25
- The Ollama form pre-fills `http://localhost:11434/api`; the compose file runs the app in a container with no host mapping (our inference: a container-reachable address is needed; not tested) | https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts , https://github.com/LyoSU/capka/blob/master/docker-compose.yml | read 2026-12-25
- The app refreshes a model catalog from OpenRouter, a LiteLLM file on GitHub and models.dev | https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts | read 2026-12-25
- Interface message files: English and Ukrainian only | https://github.com/LyoSU/capka/tree/master/messages | read 2026-12-25

## 2. Known problems
- We found no open issues on the tracker on the read date (two closed issues) | https://github.com/LyoSU/capka/issues | read 2026-12-25
- Changelog lists unreleased changes, one breaking | https://github.com/LyoSU/capka/blob/master/CHANGELOG.md | read 2026-12-25
- Website showed v0.43.0 while the latest release is v0.47.1 | https://capka.app , https://github.com/LyoSU/capka/releases/tag/v0.47.1 | read 2026-12-25

## 3. Reasons for care
- Docker socket access stays root-equivalent without rootless Docker or gVisor; CSP partial; audit log best-effort | SECURITY.md (above) | read 2026-12-25
- No privacy policy or imprint found on capka.app (privacy/ returns 404) | https://capka.app/privacy/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Open WebUI (chat with documents), Agent Zero (autonomous agent on a desktop), Odysseus (personal workspace), Onyx (company search) | our reviews of each

## 5. What our page adds
- Network default, local model address, security limits and requirements in one place, in 9 languages.
