# CoWork OS (read for /power-local-llm/cowork-os-review)

## 1. Not said up front
- macOS builds are ad hoc signed, not notarized; a browser download needs "Open Anyway" | https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md | read 2026-12-25
- Windows installers are not code signed; SmartScreen warns | https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md | read 2026-12-25
- A daily update check sends version, platform, architecture and surface even with usage reporting off | https://coworkosapp.com/privacy-policy/ | read 2026-12-25
## 2. Known problems
- No published Intel Mac or Linux desktop build; open issues request both | https://github.com/CoWork-OS/CoWork-OS/issues | read 2026-12-25
## 3. Reasons for care
- The recommended installer pipes a web script into the shell | https://coworkosapp.com/ | read 2026-12-25
- With a cloud model, prompts and context go to that provider | https://coworkosapp.com/guides/ai-agent-privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenWork, Eigent, Goose: other open-source agent apps; see their PromptQuorum reviews for scope.
## 5. What our page adds
- Signing status, local-versus-cloud setup and data flow in one place, without testing claims.
