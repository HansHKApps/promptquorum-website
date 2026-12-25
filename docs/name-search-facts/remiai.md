# RemiAI (read for /power-local-llm/remiai-review)

## 1. Not said up front
- Desktop installers are on GitHub Releases; the website describes only clone-and-run and shows v2.4.0 | https://remiai.crickdevs.com and https://github.com/Houloude9IOfficial/RemiAI/releases/tag/v2.10.0 | read 2026-12-25
## 2. Known problems
- v2.10.0 has no Intel Mac asset (v2.9.0 had one) | https://github.com/Houloude9IOfficial/RemiAI/releases | read 2026-12-25
- macOS builds are ad-hoc signed, not notarized | https://github.com/Houloude9IOfficial/RemiAI#readme | read 2026-12-25
- Website says Node.js 18, README says Node.js >= 20 | same two sources | read 2026-12-25
- Issue tracker: we found no open or closed issues (pull requests excluded) | GitHub API | read 2026-12-25
## 3. Reasons for care
- Code sandbox is "designed to prevent accidents, not to provide true security isolation"; bash full mode runs with user permissions | https://github.com/Houloude9IOfficial/RemiAI/blob/main/SECURITY.md | read 2026-12-25
- Hosted providers receive what is sent to them; browser automation (off by default) can reach local services | same | read 2026-12-25
## 4. Alternatives (and when each is better)
- Odysseus: broader self-hosted workspace; Leon AI: assistant framework; OpenClaw: agent orchestration | directory tiles | read 2026-12-25
## 5. What our page adds
- Install limits, security-file warnings and data paths in one place.
