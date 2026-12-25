# Freestyle (read for /power-local-llm/freestyle-review)

## 1. Not said up front
- Privacy policy (updated 2026-08-16) says using Freestyle requires a free account; the setup screen offers local models or own API keys with "No Freestyle account needed" | https://freestylevoice.com/privacy and https://github.com/freestyle-voice/freestyle/blob/main/apps/electron/src/renderer/src/pages/onboarding.tsx | read 2026-12-25
- Free plan: 3,000 dictated words and 50 Remix turns a week; no statement found on whether the word limit applies to local models | https://freestylevoice.com/pricing | read 2026-12-25
## 2. Known problems
- Windows downloads a prebuilt Whisper binary; other systems build whisper.cpp with CMake when none is found (source code reading, not tested) | https://github.com/freestyle-voice/freestyle/blob/main/apps/server/src/lib/whisper/models.ts | read 2026-12-25
- Downloads page names both macOS 13 and macOS 12 as minimum | https://freestylevoice.com/downloads | read 2026-12-25
## 3. Reasons for care
- Diagnostics go to Sentry, can be turned off; DO_NOT_TRACK=1 honoured | https://freestylevoice.com/privacy , apps/server/src/lib/sentry.ts | read 2026-12-25
- Assistant requests go through OpenRouter, account links through Composio | https://freestylevoice.com/privacy | read 2026-12-25
- Standalone server has no built-in authentication | https://github.com/freestyle-voice/freestyle/blob/main/apps/docs/self-hosting.mdx | read 2026-12-25
## 4. Alternatives (and when each is better)
- Whispering (open source, local or chosen cloud), OpenWhispr (meeting notes too), Hex (also iOS/Android), Vocalinux (Linux only) | our reviews | read 2026-12-25
## 5. What our page adds
- The account contradiction, plan limits, build behaviour and data flow in one place; no testing claimed.
