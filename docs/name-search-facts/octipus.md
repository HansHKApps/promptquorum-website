# Octipus (read for /power-local-llm/octipus-review)

## 1. Not said up front
- The one-command installer clones and compiles `main`; it is a source install of the development branch, not a pinned release | https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md | read 2026-12-25
- Latest release v0.8.0 (2026-12-02) is the final Node.js backend release; the Rust backend on main is different | https://github.com/PatriceA/octipus/releases/tag/v0.8.0 | read 2026-12-25
- The website install guide still asks for Node.js and npm | https://octipus.cc/docs/getting-started/installation/ | read 2026-12-25
## 2. Known problems
- Alpha status | https://github.com/PatriceA/octipus | read 2026-12-25
- No native Windows backend (WSL2 or Docker); bundled PostgreSQL only for Linux x86_64 | https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md | read 2026-12-25
- We found no privacy policy or impressum page | https://octipus.cc | read 2026-12-25
## 3. Reasons for care
- Agents can use files, Git, shell and browser; untrusted input without sandboxing is not recommended | https://github.com/PatriceA/octipus/blob/main/SECURITY.md | read 2026-12-25
- Connected providers and services receive the data sent to them | https://github.com/PatriceA/octipus | read 2026-12-25
## 4. Alternatives (and when each is better)
- Octop: desktop installers, several agents per user | /power-local-llm/octop-review
- Multica: managing coding agents | /power-local-llm/multica-review
- Mission Control: dispatching tasks and tracking spend across agent runtimes | /power-local-llm/mission-control-review
## 5. What our page adds
- Release versus main, platform limits and local-model needs in one place.
