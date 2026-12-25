# OpenChamber (read for /power-local-llm/openchamber-review)

## 1. Not said up front
- Three critical security advisories affect versions before 2.10.2; one allowed a web page to run shell commands on a passwordless server | https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429 | read 2026-12-25
- Update check sends version, OS, architecture, app kind and a random installation ID; ID can be switched off | https://openchamber.dev/privacy/ | read 2026-12-25
- Custom provider (e.g. Ollama) needs an API key or env reference to show as connected | https://docs.openchamber.dev/providers/ | read 2026-12-25
## 2. Known problems
- User reports: chat scroll freezes on desktop; Windows process disappearing while agents run (open issues 8570, 7835) | https://github.com/openchamber/openchamber/issues | read 2026-12-25
## 3. Reasons for care
- Signing in gives the access of the user running the app | https://github.com/openchamber/openchamber/blob/main/SECURITY.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- opencode (terminal), Codeg (several agents), CloudCLI (web UI for CLIs) | own directory records | read 2026-12-25
## 5. What our page adds
- Fixed version, local model path and data sent, in one place
