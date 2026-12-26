# Resident (read for /power-local-llm/resident-review)

## 1. Not said up front
- Shortcuts action needs iOS 27; Apple Intelligence model needs iOS 26 and a supported device; the 27B model needs 12 GB | https://getresident.app (FAQ) | read 2026-12-26
- The 382 of 398 test result comes from a public suite whose services are simulated | https://getresident.app (Engineering, "How this is checked") | read 2026-12-26
- App Store: free, 52.7 MB, iOS/iPadOS 18.0+, English only, age 16+ ("Unrestricted Web Access"), no in-app purchase listed; model download separate (recommended about 1.3 GB) | https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938 | read 2026-12-26

## 2. Known problems
- Maker: a small model can make mistakes; not as good as Claude Code or Codex | https://getresident.app (FAQ, store text) | read 2026-12-26
- App Store build 1.0 dated 2026-12-02, older than repository changes merged later (PR #6, 2026-12-18) | iTunes lookup, GitHub | read 2026-12-26
- Repository created 2026-11-16, one release (v1.0, 2026-12-04, no assets), four open pull requests | https://github.com/jflick58/resident | read 2026-12-26

## 3. Reasons for care
- Privacy page (updated 2026-11-16): web search sends search terms, page reading requests the address, connectors receive what the tool call asks for, model downloads come from Hugging Face, an added server (Ollama) receives the chat; first three have a switch per agent | https://getresident.app/privacy/ | read 2026-12-26
- App Store privacy label (developer-filled, not verified by Apple): "Data Not Collected" | App Store page | read 2026-12-26
- Seller is an individual; no address or country on the privacy page (HQ flag unset) | privacy page | read 2026-12-26

## 4. Alternatives (and when each is better)
- PocketPal AI: free, MIT, iPhone and Android (tile) | /power-local-llm/pocketpal-ai-review
- Off Grid: open core, phone and desktop (tile) | /power-local-llm/off-grid-ai-review
- Private LLM: paid, closed source, iPhone and Mac (tile) | /power-local-llm/private-llm-review

## 5. What our page adds
- Version, memory and data-flow limits from the store page, privacy page and repository in one place.

## Freshness
- PR #6 merged 2026-12-18 (21 files app code) https://github.com/jflick58/resident/pull/6 ; App Store v1.0 2026-12-02; release v1.0 2026-12-04 | read 2026-12-26
