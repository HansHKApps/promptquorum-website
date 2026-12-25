# Voquill (read for /power-local-llm/voquill-review)

## 1. Not said up front
- The mobile app source offers only Cloud (default) and API modes, no on-device mode | https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart | read 2026-12-25
- Default local Whisper model size is tiny | https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts | read 2026-12-25
- Pro is 8 USD a month billed annually | https://voquill.com/dictation/ | read 2026-12-25

## 2. Known problems
- User report (one user): local Whisper output truncated after a mid-recording pause | https://github.com/voquill/voquill/issues/500 | read 2026-12-25

## 3. Reasons for care
- Mixpanel analytics; disabled for enterprise deployments; no consumer opt-out named | https://voquill.com/privacy/ | read 2026-12-25
- Cloud mode sends audio to Voquill servers and Groq | https://voquill.com/privacy/ | read 2026-12-25
- Company home page now centres on software for pathology labs; dictation at /dictation | https://voquill.com/about/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Handy (free MIT, on-device), OpenWhispr (local models on iPhone too), Amical (local Mac/Windows) | their PromptQuorum reviews

## 5. What our page adds
- Desktop vs phone difference, price and data flow in one place, in 9 languages. Not hands-on tested.
