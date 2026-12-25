# OpenTypeless (read for /power-local-llm/opentypeless-review)

## 1. Not said up front
- No speech model ships in the app; local speech means a Whisper-compatible server the user runs (e.g. Speaches), or Apple Speech on macOS (code requires on-device recognition where supported) | https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints | read 2026-12-25
- Free managed cloud trial is one-time: 15 minutes of speech and 100,000 tokens; Pro 4.99 USD a month; Lifetime 89.99 USD | https://www.opentypeless.com/en/pricing | read 2026-12-25

## 2. Known problems
- Open issue: the polish step can drop negations; maintainer added a prompt-level mitigation, no guarantee | https://github.com/tover0314-w/opentypeless/issues/125 | read 2026-12-25
- Open issue: AI Polish changes Korean punctuation to full-width forms | https://github.com/tover0314-w/opentypeless/issues/171 | read 2026-12-25

## 3. Reasons for care
- Windows installers have no Authenticode publisher signature | https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101 | read 2026-12-25
- Signed-in managed cloud users send optional experience diagnostics (no audio or text); can be disabled | https://www.opentypeless.com/en/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Handy (on-device recognition, no server), OpenWhispr (local models in the app), Amical (local Mac/Windows) | their PromptQuorum reviews

## 5. What our page adds
- Local setup, data flow, price and limits in one place, in 9 languages. Not hands-on tested.
