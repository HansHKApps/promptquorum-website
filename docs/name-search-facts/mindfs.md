# MindFS (read for /power-local-llm/mindfs-review)

## 1. Not said up front
- `-e2ee` (end-to-end encryption) is false by default; on first enablement a pairing secret is printed; LAN access also needs `-tls` | https://github.com/a9gent/mindfs#flags | read 2026-12-25
- Contains no AI model; needs at least one agent CLI; no local-model setup is documented in the README | https://github.com/a9gent/mindfs#quick-start | read 2026-12-25
- Default listen address is 127.0.0.1:7331 | https://github.com/a9gent/mindfs#flags | read 2026-12-25
- Android APK on the download list is v0.3.7 while desktop builds are v0.6.0 | https://relay.a9gent.com/mindfs-downloads/versions.json | read 2026-12-25

## 2. Known problems
- User report (July 2026): tracked `.mindfs/plugins/*.js` loaded automatically on opening a repository. Maintainer replied 2026-07-29 that a new version fixed it; issue still open; fix not verified by us (the source now has web/src/plugins/trust.ts) | https://github.com/a9gent/mindfs/issues/74 | read 2026-12-25

## 3. Reasons for care
- File browsing and command execution from the web UI | https://github.com/a9gent/mindfs#command-execution | read 2026-12-25
- Relay goes through a9gent.com; privacy, terms and impressum paths return 404 and none is linked on the home page | https://relay.a9gent.com/ | read 2026-12-25
- Sign-in options: GitHub, Google, Linux.do, password | https://relay.a9gent.com/login | read 2026-12-25
- Autostart stores an environment snapshot that can contain credentials | https://github.com/a9gent/mindfs#run | read 2026-12-25
- Token Station (paid top-ups) describes several model groups as account pools | https://github.com/a9gent/mindfs#model-api-gateway | read 2026-12-25
- Licence AGPL-3.0 | https://github.com/a9gent/mindfs/blob/main/LICENSE | read 2026-12-25
- Hourly update check against GitHub | https://github.com/a9gent/mindfs/blob/main/server/internal/update/service.go | read 2026-12-25

## 4. Alternatives (and when each is better)
- Orca: desktop agent IDE with parallel worktrees and phone companion apps | /power-local-llm/orca-review (tile facts)
- Emdash: desktop app running agent CLIs in parallel worktrees, locally or over SSH | /power-local-llm/emdash-review (tile facts)
- OpenCode: the agent itself, supports local models | /power-local-llm/opencode-review (tile facts)

## 5. What our page adds
- Encryption default, relay sign-in and missing policy pages, and the version gap between downloads in one place.
