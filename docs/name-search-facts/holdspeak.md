# HoldSpeak (read for /power-local-llm/holdspeak-review)

## 1. Not said up front
- With a cloud engine selected, the terminology dictionary's terms are also sent to Google or OpenAI as spelling hints | https://github.com/timmal/HoldSpeak#readme | read 2026-12-25
- With Fallback on, audio can go to the other cloud provider if its key is saved | https://github.com/timmal/HoldSpeak#readme | read 2026-12-25
- Speed figures come from tests on speech synthesised with macOS `say` on an M2 Max | https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md | read 2026-12-25
## 2. Known problems
- Self-signed, not notarized: macOS blocks the first launch; with a cloud engine, keychain password prompt after each update | README | read 2026-12-25
- A dictation is lost if the fallback model is not yet downloaded | README | read 2026-12-25
## 3. Reasons for care
- Needs Microphone, Accessibility and Input Monitoring | README, SECURITY.md | read 2026-12-25
- 7 GitHub stars, one maintainer account, repo created April 2026 | GitHub API | read 2026-12-25
## 4. Alternatives (and when each is better)
- FluidVoice, VoiceInk, Handy, Amical: see our reviews (Handy and Amical also cover Windows)
## 5. What our page adds
- Data-flow facts, permission list and measurement caveat in one place; neutral links to alternatives
