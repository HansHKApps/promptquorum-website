# EnviousWispr (read for /power-local-llm/enviouswispr-review)

## 1. Not said up front
- Usage analytics (PostHog) and crash reports (Sentry) are on by default in the Mac app; each can be switched off in App Settings > Privacy; the Android app has no in-app switch | https://enviouswispr.com/privacy-policy/ (section 12) | read 2026-12-25
- Feedback text may pass through the maker's website to TypeSafe, an AI service provider, before a report is sent | https://enviouswispr.com/privacy-policy/ (section 12) | read 2026-12-25
- A local diagnostics diary of recent dictations stays on the Mac regardless of the switches; crash recovery can temporarily keep audio on disk | https://enviouswispr.com/privacy-policy/ and https://github.com/saurabhav88/EnviousWispr#privacy | read 2026-12-25
## 2. Known problems
- EG-1 polish models are not open source (EG-1 Community Model License bars redistribution and bundling into commercial products) | https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt | read 2026-12-25
- Windows and iPhone versions are pre-release; Android source lives in a separate repository | https://github.com/saurabhav88/EnviousWispr#quick-start | read 2026-12-25
## 3. Reasons for care
- The terms say the maker may discontinue the app at any time and are not obliged to support any version | https://enviouswispr.com/terms-of-service/ | read 2026-12-25
- Benchmark figures (EG-1 96.8% on 1,462 English dictations) come from the maker's own public benchmark; not checked | https://github.com/saurabhav88/EnviousWispr#proof--benchmarks | read 2026-12-25
- Cloud polish sends text and the custom word list (which may include contact names) to the chosen provider | https://enviouswispr.com/privacy-policy/ (section 13) | read 2026-12-25
## 4. Alternatives (and when each is better)
- FluidVoice (free Mac, GPL-3.0), VoiceInk (Mac, one-time price), Superwhisper (more platforms, proprietary freemium) | /power-local-llm/fluidvoice-review | read 2026-12-25
## 5. What our page adds
- A plain list of what is sent by default (analytics, crash reports, feedback) versus what stays local, plus the licence split between app code and models
