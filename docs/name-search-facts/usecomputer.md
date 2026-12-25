# usecomputer (read for /power-local-llm/usecomputer-review)

## 1. Not said up front
- The repository holds a second skill, approving-passkeys, that lets an agent approve passkey prompts on macOS and fill the Mac login password from Keychain with set-value | https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md | read 2026-12-25
- No model is included; the README examples use OpenAI and Anthropic computer tools; no local model setup is documented | https://github.com/remorses/usecomputer#readme | read 2026-12-25
- Window screenshots are not supported on Linux yet | https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig | read 2026-12-25

## 2. Known problems
- observe and wake are macOS only | README; zig/src/lib.zig | read 2026-12-25
- Only open issue: #1 "Support for windows" (2026-03-24), although the README lists Windows and v0.3.0 has a Windows build | https://github.com/remorses/usecomputer/issues/1 | read 2026-12-25

## 3. Reasons for care
- Needs Accessibility and Screen Recording on macOS; observe needs Input Monitoring and streams key presses | README; CHANGELOG 0.2.0 | read 2026-12-25
- Screenshots go to whatever model the agent uses | README | read 2026-12-25
- No privacy policy found; a text search of the source found no analytics library | repository | read 2026-12-25
- MIT, Tommy D. Rossi | LICENSE | read 2026-12-25

## 4. Alternatives (and when each is better)
- LocalDive: desktop assistant with local models through Ollama
- TabPilot: only the Chrome browser needs to be controlled
- browser-use: web tasks, works with a local Ollama model
- phone-harness: phones instead of desktops

## 5. What our page adds
- The passkey skill, the missing local-model documentation and the per-platform limits in one place
