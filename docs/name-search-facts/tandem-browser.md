# Tandem Browser (read for /power-local-llm/tandem-browser-review)

## 1. Not said up front
- Latest downloadable release is v1.11.7 (2026-12-09); source and website header say 1.11.10 | https://github.com/hydro13/tandem-browser/releases | read 2026-12-25
- Changelog security fixes after that release: v1.11.8 preview routes without auth, v1.11.9 /status showed active tab URL and title to anyone on LAN/tailnet | https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md | read 2026-12-25 (tag order and v1.11.7 source checked)
- Ships no model; no Ollama/LM Studio setup steps in the README | https://github.com/hydro13/tandem-browser | read 2026-12-25
- No memory requirement stated | README and docs/platform-support.md | read 2026-12-25

## 2. Known problems
- Developer preview; Linux best effort; macOS Intel not built | README, docs/platform-support.md | read 2026-12-25
- Windows builds unsigned | release v1.11.7 notes | read 2026-12-25
- User report, open: session inheritance fails on Linux (#31, 2026-03-24) | https://github.com/hydro13/tandem-browser/issues/31 | read 2026-12-25

## 3. Reasons for care
- API listens on 0.0.0.0 by default; maker says do not expose to the public internet | src/config/manager.ts, README | read 2026-12-25
- Agent acts in logged-in sessions; cloud agents receive page content | README | read 2026-12-25
- Release notes: hides from sites that an AI drives the browser | https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7 | read 2026-12-25
- No privacy policy or imprint page found (privacy, impressum, terms return 404) | https://tandembrowser.org | read 2026-12-25
- URLhaus / ThreatFox feeds need the user's own abuse.ch key | README | read 2026-12-25

- SECURITY.md Hall of Fame credits an external security audit covering several areas (issue #34) | https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- BrowserOS: own chat with local models | /power-local-llm/browseros-review
- Nanobrowser: agent inside the existing browser | /power-local-llm/nanobrowser-review
- Browser MCP: existing AI app drives the existing Chrome | /power-local-llm/browser-mcp-review

## 5. What our page adds
- The version gap between download and source, checked on both sides.
