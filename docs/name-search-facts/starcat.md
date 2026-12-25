# Starcat (read for /power-local-llm/starcat-review)

## 1. Not said up front
- App Store and website (Direct) builds use separate data directories; licences and purchases do not transfer | https://starcat.mintlify.app/getting-started/installation | read 2026-12-25
- US App Store Pro: $2.99 / $19.99 / $39.99; starcat.ink: $3.99 / $29.99 / $39.99 | https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12 and https://starcat.ink | read 2026-12-25
- Recommended on-device model Qwen3.5 4B 4bit: estimated download 3.1 GB, memoryRecommendation 5.5 GB | https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift | read 2026-12-25

## 2. Known problems
- Apple Silicon and macOS 15+ only; no Intel build | https://starcat.mintlify.app/getting-started/installation | read 2026-12-25
- App Store description lists AI summaries/chat as Pro; docs say on-device tasks skip Pro (the docs table also shows "No" for free) | https://starcat.mintlify.app/subscribe/plan-comparison | read 2026-12-25

## 3. Reasons for care
- OAuth scopes read:user and public_repo | https://starcat.ink/privacy.html | read 2026-12-25
- public_repo includes read/write access to public repositories | https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps | read 2026-12-25
- Remote AI requests can include private notes; IP logged up to 30 days on the developer's AI proxy | https://starcat.ink/privacy.html | read 2026-12-25
- EULA governed by the law of the PRC | https://starcat.ink/eula.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- Karakeep: general self-hosted bookmarks | /power-local-llm/karakeep-review
- Smart Connections: Obsidian notes | /power-local-llm/smart-connections-review
- Vow Ask Your Files: document folders on Windows | /power-local-llm/vow-ask-your-files-review

## 5. What our page adds
- The build choice, both price lists, the model download size and the permission scope in one place.
