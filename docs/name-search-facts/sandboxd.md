# sandboxd (read for /power-local-llm/sandboxd-review)

## 1. Not said up front
- Built-in free AI is a hosted service (OpenCode free tier), not local | README | read 2027-01-02
- Engine mounts the Docker socket (effectively host-root) | docs/production-safety.md | read 2027-01-02
## 2. Known problems
- 0.x beta; desktop builds are unsigned previews | README, docs/desktop.md, release desktop-preview-v0.3.30.1 | read 2027-01-02
## 3. Reasons for care
- API auth off by default, outbound network open, self-hosted telemetry on by default | README, docs/telemetry.md | read 2027-01-02
## 4. Alternatives (and when each is better)
- Dyad, bolt.diy (builders only), OpenHands (coding agent) | our tiles | read 2027-01-02
## 5. What our page adds
- Security defaults and model routes in one place; no testing claimed.
