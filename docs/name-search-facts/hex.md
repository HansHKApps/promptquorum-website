# Hex (read for /power-local-llm/hex-review)

## 1. Not said up front
- Custom command handlers and npm dependencies run with the user's permissions and are not sandboxed | https://github.com/anomalyco/hex/blob/dev/SECURITY.md | read 2026-12-25
- The first run downloads a speech model | https://github.com/anomalyco/hex | read 2026-12-25
- The repository documents an opt-in Remote Dictation lab that routes speech to a remote backend | https://github.com/anomalyco/hex/blob/dev/docs/remote-dictation.md | read 2026-12-25

## 2. Known problems
- 3.9.0 quit at launch on macOS 15; fixed in 3.9.1 | https://anoma.ly/hex/changelog | read 2026-12-25
- User report, open: Windows stuck on "Enabling…" | https://github.com/anomalyco/hex/issues/988 | read 2026-12-25
- Windows SmartScreen can warn | https://anoma.ly/hex/windows | read 2026-12-25

## 3. Reasons for care
- Optional OpenCode rewrite and Annotate pass content to the user's OpenCode setup | https://anoma.ly/hex/llms-full.txt | read 2026-12-25
- Privacy policy at /hex/privacy covers only iPhone and Android | https://anoma.ly/hex/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Handy: simpler dictation only | /power-local-llm/handy-review
- OpenWhispr: choice of local or cloud transcription | /power-local-llm/openwhispr-review
- MacParakeet: Mac-only app | /power-local-llm/macparakeet-review
- Meetily: meeting-focused | /power-local-llm/meetily-review

## 5. What our page adds
- Requirements, the unsandboxed-script note and the data-flow exceptions in one place, plus segment alternatives.
