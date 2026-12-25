# OpenWhisper (read for /power-local-llm/openwhisper-review)

## 1. Not said up front
- Local speech recognition keeps the recording on the computer, but AI cleanup, Command Mode, meeting AI insights, actions and API speech engines send text or audio to the service the user picks | https://openwhisper.app/docs/privacy-and-offline/ | read 2026-12-25
- The update check is on by default (asks GitHub at launch and every 4 hours, sends only the app version) | https://openwhisper.app/docs/privacy-and-offline/ | read 2026-12-25
- The home page download buttons link v2.9.10 while the latest release is 2.9.24 | https://openwhisper.app/ and https://github.com/Knuckles92/OpenWhisper/releases | read 2026-12-25
## 2. Known problems
- Windows installer is unsigned (SmartScreen warning); macOS signed and notarized from 2.9.11 | https://openwhisper.app/docs/installation/ | read 2026-12-25
- macOS build labelled Preview on the website; Intel Macs run from source only | https://openwhisper.app/ | read 2026-12-25
- Linux meeting system audio is a preview | https://github.com/Knuckles92/OpenWhisper (README, Meetings) | read 2026-12-25
## 3. Reasons for care
- A server elsewhere on the LAN counts as remote; plugins, webhooks, actions send configured content to addresses the user sets | https://openwhisper.app/docs/privacy-and-offline/ | read 2026-12-25
- Individual maintainer (MIT file names Knuckles92); no privacy policy or imprint page found on the website | https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE | read 2026-12-25
- Name collisions: OpenWhispr (openwhispr.com) and open-wispr (open-wispr.com) are different projects | directory tiles openwhispr, open-wispr | read 2026-12-25
## 4. Alternatives (and when each is better)
- Handy (free MIT, dictation-focused), Whispering (AGPL-3.0, local or cloud), OpenWhispr (freemium, adds iPhone and paid cloud) | /power-local-llm/handy-review | read 2026-12-25
## 5. What our page adds
- A feature-by-feature list of what sends data out, in plain terms, plus the name-collision and stale-download-button notes
