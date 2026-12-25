# OpenDesign (read for /power-local-llm/open-design-review)

## 1. Not said up front
- Product analytics and quality traces are on by default; the first-run banner offers Share or Don't share | https://github.com/nexu-io/open-design/blob/main/PRIVACY.md | read 2026-12-25
- Safety and reliability telemetry stays on in builds with a telemetry destination; the analytics toggle does not disable it | same | read 2026-12-25
- A plain API (BYOK) run without filesystem tools returns one complete block instead of writing project files | https://github.com/nexu-io/open-design | read 2026-12-25
## 2. Known problems
- No prebuilt Linux app | https://github.com/nexu-io/open-design/issues/4368 | read 2026-12-25
- User reports: OpenCode 2 CLI rejected | https://github.com/nexu-io/open-design/issues/9392 | read 2026-12-25
## 3. Reasons for care
- Windows installer not signed; macOS signed and notarized | https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4 | read 2026-12-25
- Website privacy policy says local design content is not collected, PRIVACY.md describes opt-out content sharing; the two are worded differently | https://open-design.ai/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- bolt.diy, Dyad: building web apps from prompts. Presenton: slide decks only. | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Privacy file and website policy read side by side, plus install facts per platform.
