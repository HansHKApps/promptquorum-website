# MetalMind (read for /power-local-llm/metalmind-review)

## 1. Not said up front
- Privacy policy: in version 1.4 the API server accepts connections from other devices on the network and "does not ask for a key"; version 1.5 (not yet released) limits it to this Mac. The App Store description says "The server listens only on this Mac" | https://metalmind.app/privacy and https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766 | read 2026-12-26
- Requires macOS 26 or later and Apple silicon; Intel Macs unsupported | https://metalmind.app (FAQ) | read 2026-12-26
- Free with no account, subscription or in-app purchase; v1.4 (6 December 2026) made training and custom models free | App Store version history and https://metalmind.app/terms | read 2026-12-26
- Training teaches "how to answer, not what is true" (style, format, role), not facts | https://metalmind.app (FAQ) | read 2026-12-26
## 2. Known problems
- About 5 GB of free unified memory for a 4-bit 8B model plus macOS share; training needs considerably more, no figure | https://metalmind.app/support | read 2026-12-26
- Trained models only answer and cannot use tools; the Apple Intelligence model cannot be trained or served by the API; first-time model downloads need a connection | https://metalmind.app/llms.txt | read 2026-12-26
- Support page does not cover the LAN behavior (we found nothing) | https://metalmind.app/support | read 2026-12-26
- App Store page shows no ratings overview yet | https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766 | read 2026-12-26
## 3. Reasons for care
- Outbound connections per the policy: Hugging Face (search, model download, first dictation/read-aloud use) and a daily Apple lookup carrying only the bundle identifier; no in-app analytics or crash reporting; website analytics (GA4) only after clicking Allow | https://metalmind.app/privacy | read 2026-12-26
- Terms: licence to use one copy, no redistribution, each model has its own licence, output not for medical, legal or financial advice, Czech law | https://metalmind.app/terms | read 2026-12-26
- No public source repository found (we found nothing)
## 4. Alternatives (and when each is better)
- MLX Studio (Apache-2.0, Mac, own engine and API), LM Studio (proprietary free, Mac/Windows/Linux), Jan (open source offline chat), Unsloth (open-source fine-tuning toolkit) | existing PromptQuorum reviews
## 5. What our page adds
- The store-text versus policy conflict on the API, with requirements and limits attributed to the maker
