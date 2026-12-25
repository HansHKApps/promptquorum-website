# RWKV App (read for /power-local-llm/rwkv-app-review)

## 1. Not said up front
- README calls the app an experimental early-stage version | https://github.com/RWKV-APP/RWKV_APP (README, branch dev) | read 2026-12-25
- README warns that devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly | same | read 2026-12-25
- Models are downloaded from Hugging Face; no total download size or RAM/disk requirement is stated | same | read 2026-12-25
- Release assets: APK 287 MB, Windows x64 setup 512 MB, Windows ARM64 setup 69 MB, macOS DMG 64 MB, Linux AppImage 57 MB | https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769 | read 2026-12-25

## 2. Known problems
- No known-problem list published in the sources read; no crash or bug data reviewed (stated as "not reviewed", not as "none").

## 3. Reasons for care
- Product page claims "Offline Ready" and "Privacy First"; no privacy policy was read, so data collection is unknown | https://rwkv.halowang.cloud | read 2026-12-25
- Store name is RWKV Chat (App Store listing id6740192639, free, iOS 16.0+, seller named as a company in Shenzhen on the listing; not used for an HQ flag) | https://apps.apple.com/app/id6740192639 | read 2026-12-25
- Licence Apache-2.0 | https://github.com/RWKV-APP/RWKV_APP | read 2026-12-25
- Release 4.9.4 (2026-12-18): faster long-message reading for some models on supported Apple devices, speculative decoding in development on Apple devices, faster replies for some models on Windows, Linux and Android | release page | read 2026-12-25
- No traffic inspection and no hands-on test by PromptQuorum (stated as "not done", not as "none").

## 4. Alternatives (and when each is better)
- PocketPal AI: mobile client for GGUF models, broader model choice | /power-local-llm/pocketpal-ai-review
- MLC Chat: mobile app running compiled models through the MLC engine | /power-local-llm/mlc-chat-review
- Locally AI: open models on iPhone, iPad and Mac via MLX | /power-local-llm/locally-ai-review

## 5. What our page adds
- Platform builds with sizes, the maturity and device warnings, and the unchecked privacy claim in one place. No testing claim.
