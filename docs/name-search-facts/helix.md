# Helix (read for /power-local-llm/helix-review)

## 1. Not said up front
- A licence is required to run Helix on Linux or Kubernetes; the README describes free use for small users | https://helix.ml/docs/deploy-linux-kubernetes , https://github.com/helixml/helix | read 2026-12-25
- Fully local models on the Mac need 64GB+ unified memory | https://helix.ml/docs/install-mac | read 2026-12-25
## 2. Known problems
- Open user report asking for a private security contact (unverified) | https://github.com/helixml/helix/issues/3520 | read 2026-12-25
- Open user report: finished task workspaces filled a disk (unverified) | https://github.com/helixml/helix/issues/3461 | read 2026-12-25
## 3. Reasons for care
- Hourly version ping: version, app count, user count, deployment ID (licence-key hash), edition | https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go | read 2026-12-25
- Documented off switch HELIX_DISABLE_VERSION_CHECK | https://helix.ml/docs/ref-configuration | read 2026-12-25
- Mac LAN sharing has no per-user authentication by default | https://helix.ml/docs/deploy-mac-operators | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenHands, Goose, Agent Zero: when one free agent is enough and no fleet platform is needed | the site's own reviews | read 2026-12-25
## 5. What our page adds
- The licence wording conflict, the default ping and the memory figures in one place.
