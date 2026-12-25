# Abu (read for /power-local-llm/abu-review)

## 1. Not said up front
- Windows has no OS-enforced sandbox; shell containment is advisory | https://github.com/PM-Shawn/Abu-Cowork#readme | read 2026-12-25
- Website lists OS sandboxing among protections without that limit | https://abuwork.com/ | read 2026-12-25
## 2. Known problems
- Windows installer is not code-signed | https://github.com/PM-Shawn/Abu-Cowork#readme | read 2026-12-25
- Security policy table lists an older supported release line | https://github.com/PM-Shawn/Abu-Cowork/blob/main/SECURITY.md | read 2026-12-25
## 3. Reasons for care
- Individual developer, active development, provided as is | https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md | read 2026-12-25
- Network isolation is set through environment variables, off by default on Windows | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenWork: Linux builds; Eigent: agent workspace with browser and terminal; goose: Linux Foundation project
## 5. What our page adds
- Protection gap by operating system and permission modes. Not installed or tested.
