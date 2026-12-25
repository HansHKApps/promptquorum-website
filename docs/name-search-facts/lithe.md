# Lithe (read for /power-local-llm/lithe-review)

## 1. Not said up front
- The 0.8.39 release notes say the macOS app is ad hoc signed and the Windows x64 installer has no publisher signature. | https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39 | read 2026-12-25
- AI features run through CLIs the user installs and signs in to (Claude Code, Codex, Pi, Antigravity); model costs are between user and provider. | https://lithe.top | read 2026-12-25
- Local model routes are documented in the plugin docs, not on lithe.top or in the main README: the Codex plugin lists built-in Ollama and LM Studio providers; the Pi plugin accepts a custom provider address. | https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md , https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md | read 2026-12-25

## 2. Known problems
- The 0.8.39 notes say the GitHub plugin does not offer the former AI-generated pull request descriptions, shortcuts or Agent review actions; the README overview still lists pull request descriptions. | https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39 , https://github.com/1lck/Lithe-IDEA | read 2026-12-25
- .deb and .rpm packages are no longer published after 0.8.38. | https://github.com/1lck/Lithe-IDEA | read 2026-12-25
- Young project: the repository was created on 2 August 2026. | GitHub API repos/1lck/Lithe-IDEA | read 2026-12-25

## 3. Reasons for care
- We found no privacy policy or imprint on lithe.top (/privacy, /terms, /imprint returned 404) and no telemetry statement in the README. | https://lithe.top | read 2026-12-25
- The Rust Core is a separate repository without a root LICENSE file; its crate manifests declare Apache-2.0. | https://github.com/Lithe-IDEA/Lithe-core-rust | read 2026-12-25
- With a cloud provider configured in the chosen CLI, prompts and code go to that provider (follows from how the CLIs work). | https://lithe.top | read 2026-12-25

## 4. Alternatives (and when each is better)
- Zed (native editor with documented Ollama and LM Studio support), Cursor (local mode review), OpenCode (terminal agent). See our reviews.

## 5. What our page adds
- Signature status, the two local-model routes and their limit (Codex speaks only the Responses protocol), and the missing privacy page in one place.
