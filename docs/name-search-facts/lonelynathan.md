# LonelyNathan (read for /power-local-llm/lonelynathan-review)

## 1. Not said up front
- The website offers a "Download for Linux" button and the version line "v0.0.0"; the GitHub release v0.13.0 (2026-12-11) lists LonelyNathan-0.13.0-arm64.dmg, LonelyNathan.Setup.0.13.0.exe, an AppImage and lonelynathan_0.13.0_amd64.deb | https://lonelynathan.app and https://github.com/kkomelin/n8n-ollama-desktop/releases | read 2026-12-25
- Docker has to be installed first ("Requires Docker" on the site; README note) | https://github.com/kkomelin/n8n-ollama-desktop#readme | read 2026-12-25
- First start pulls n8n and Ollama images and downloads llama3.2:3b (about 2 GB) | README and docs/development.md | read 2026-12-25

## 2. Known problems
- The site version line (v0.0.0) and single Linux button do not match the release page | same sources | read 2026-12-25
- Previous release v0.12.0 is dated 2026-04-15, eight months before v0.13.0 (2026-12-11) | releases page | read 2026-12-25
- Single maintainer named (Konstantin Komelin, site footer); GitHub page showed few stars and 1 fork | site, repo page | read 2026-12-25
- We found no list of known bugs in the README; issue tracker count could not be read (no claim made)

## 3. Reasons for care
- Using a host LM Studio or Ollama requires the server to listen on 0.0.0.0 (docs/host-llm-servers.md) | https://github.com/kkomelin/n8n-ollama-desktop/blob/main/docs/host-llm-servers.md | read 2026-12-25
- App licence Apache-2.0 (LICENSE); the n8n it runs uses n8n's own Sustainable Use License (n8n LICENSE.md) | https://github.com/n8n-io/n8n/blob/master/LICENSE.md | read 2026-12-25
- Telemetry: n8n diagnostics and version notifications are disabled by default via compose.yaml (docs/telemetry.md); a node calling an online service sends data there (inference from the maker's "no integrations removed") | read 2026-12-25
- No privacy policy page, no impressum found: HQ country not set. Signing status of installers not checked.

## 4. Alternatives (and when each is better)
- n8n alone (existing review): if you already host n8n; Sim: agent workflows via Docker Compose; Activepieces: web-based automation with MCP; Windmill: scripts-to-workflows platform | existing PromptQuorum reviews

## 5. What our page adds
- Platform mismatch between site and releases, Docker requirement, licence split and host-server exposure in one place, with attributed sources.
