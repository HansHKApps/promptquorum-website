# DeskDive (read for /power-local-llm/deskdive-review)

Read 2026-12-25. No hands-on testing. robots.txt of deskdive.dev read first (allows all agents).

## 1. Not said up front
- macOS archives are unsigned and not notarized; clear quarantine with xattr after checking SHA256SUMS | https://github.com/lymvista/DeskDive/blob/main/SECURITY.md (section "Current signing and audit status") and https://deskdive.dev/what-leaves-your-computer/ | read 2026-12-25
- Windows release archives currently ship unsigned while the SignPath certificate completes issuance | same sources | read 2026-12-25
- No paid independent third-party penetration test has been completed (maker statement) | same sources | read 2026-12-25
- Wayland is capture-only pending hardware verification; X11 is the full-featured Linux path | https://github.com/lymvista/DeskDive (README FAQ) | read 2026-12-25
- Default routing has speech and brain disabled, so no model is connected until the user adds one | https://deskdive.dev/what-leaves-your-computer/ | read 2026-12-25

## 2. Known problems
- Open user-reported issue #341 (openai-grounding treats bare norm1000 replies as pixel coordinates) and #342 (HiDPI ergonomics for a local grounder); labelled as user reports | https://github.com/lymvista/DeskDive/issues | read 2026-12-25
- Repository created 2026-12-15 (GitHub API); releases v0.5.0 and v0.5.1 both published 2026-12-25; v0.4.2 on 2026-12-21 | https://github.com/lymvista/DeskDive/releases | read 2026-12-25
- Maintained by its creator on one Linux X11 workstation per GOVERNANCE.md; real-hardware coverage for macOS, Wayland and Windows is limited | https://github.com/lymvista/DeskDive/blob/main/GOVERNANCE.md | read 2026-12-25
- deskdive.dev/about and /privacy return 404; no operator, company or country named | https://deskdive.dev/about/ , https://deskdive.dev/privacy/ | read 2026-12-25

## 3. Reasons for care
- The tool captures the screen and injects mouse and keyboard input; cloud roles send frames, prompts and optional microphone audio to the configured provider; only 127.0.0.1, ::1 and localhost stay on the device, LAN hosts do not | https://deskdive.dev/what-leaves-your-computer/ and https://deskdive.dev/local-first/ | read 2026-12-25
- Maker states no LLM-based desktop agent can guarantee complete immunity to indirect prompt steering | https://deskdive.dev/what-leaves-your-computer/ | read 2026-12-25
- API keys stored as plaintext in a private config folder (0600) | same page | read 2026-12-25
- README says deskdive.org is an unofficial third-party site | https://github.com/lymvista/DeskDive | read 2026-12-25
- Install scripts are piped into a shell (curl | sh, irm | iex) | README | read 2026-12-25
- License: MIT OR Apache-2.0 (LICENSE-MIT, LICENSE-APACHE) | https://github.com/lymvista/DeskDive | read 2026-12-25

## 4. Alternatives (and when each is better)
- Cua (/power-local-llm/cua-review): sandboxes and drivers for agents on real desktop apps; better when isolation matters.
- usecomputer (/power-local-llm/usecomputer-review): small command-line layer; better when you only need screenshots and input.
- Open Interpreter (/power-local-llm/open-interpreter-review): model runs code and controls the computer; better for code-first tasks.
- OpenClaw (/power-local-llm/openclaw-review): orchestration framework; better for multi-step agent workflows.
Source for the alternatives: the directory tiles of these apps (no hands-on comparison).

## 5. What our page adds
- Unsigned-build, audit and data-flow facts in one place, and the local Ollama route with the loopback-versus-LAN distinction. The README comparison table against OpenAI Skydive and the README benchmark numbers are deliberately not repeated.
