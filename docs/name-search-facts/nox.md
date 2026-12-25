# Nox (read for /power-local-llm/nox-review)

## 1. Not said up front
- A default scan sends the dependency list (ecosystem, package, version) to NOX Intelligence; --offline stops all outbound traffic; scan.intelligence.disabled uses OSV.dev | https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md | read 2026-12-25
- A scan can also pull Dockerfile base images and let Go fetch modules | https://github.com/Nox-HQ/nox | read 2026-12-25
- A bare `brew install nox` installs an unrelated package | https://nox-hq.dev/get-started | read 2026-12-25

## 2. Known problems
- Open issue: SSRF-001 covers no Go, C#, PHP or Ruby | https://github.com/Nox-HQ/nox/issues/1410 | read 2026-12-25
- No privacy policy page found (/privacy returns the home page) | https://nox-hq.dev/privacy | read 2026-12-25

## 3. Reasons for care
- `nox attack run` sends active test payloads; needs --authorize | https://github.com/Nox-HQ/nox | read 2026-12-25
- Optional llm-triage plugin sends finding and code snippet to the configured endpoint | https://github.com/Nox-HQ/nox | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenQodex, PR-Agent: model-based review of code changes rather than rule-based scanning | /power-local-llm/openqodex-review, /power-local-llm/pr-agent-review

## 5. What our page adds
- Network behaviour and off switches, install-name trap, local model setup, all 9 languages
