# FreeFlow (read for /power-local-llm/freeflow-review)

## 1. Not said up front
- Window context capture is on by default, with a full-desktop fallback | https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift | read 2026-12-25
- Groq is the default provider; local servers are optional | https://github.com/zachlatta/freeflow#readme | read 2026-12-25
## 2. Known problems
- Open user report: a failed or cancelled transcription deletes the recording | https://github.com/zachlatta/freeflow/issues/317 | read 2026-12-25
## 3. Reasons for care
- 1.4.0 keeps API keys in a settings file with owner-only permissions, not the Keychain | https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift | read 2026-12-25
## 4. Alternatives (and when each is better)
- FluidVoice (on-device recognition), VoiceInk (paid, local models), Handy (cross-platform local) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- Context defaults, key storage and the local route, read from the code.
