# DeftHand (read for /power-local-llm/defthand-review)

## 1. Not said up front
- Umeng analytics/APM SDK initialised at app start; no consent check seen around the call | https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt | read 2026-12-25
- README and website privacy section do not mention it | https://github.com/Joker-x-dev/DeftHand, https://hand.jokerxdev.com | read 2026-12-25
- The app loads a privacy policy from the developer server (LegalDocViewModel/ParamService); not read, may disclose it | GitHub source | read 2026-12-25
## 2. Known problems
- Beta pre-release; repository created 2026-12-12 | GitHub API | read 2026-12-25
## 3. Reasons for care
- Accessibility control of the screen; optional ADB/root; market shows ad-skip rules and sign-in macros for third-party apps | https://hand.jokerxdev.com | read 2026-12-25
## 4. Alternatives
- PhoneClaw (iPhone), Phone Harness (computer drives phone) | existing PromptQuorum reviews
## 5. What our page adds
- Puts the analytics SDK and the app-terms risk up front.
