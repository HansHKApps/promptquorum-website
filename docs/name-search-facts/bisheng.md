# BISHENG (read for /power-local-llm/bisheng-review)

## 1. Not said up front
- Minimum 8 CPU cores, 32 GB RAM, Docker, Docker Compose; default stack starts MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus | https://github.com/dataelement/bisheng | read 2026-12-25
- Preset usage dashboards are commercial-edition only; no price found | https://github.com/dataelement/bisheng | read 2026-12-25

## 2. Known problems
- docker/.env.example on main names image tag v3.2.0-alpha2 (pre-release); the same file at tag v3.1.3 names v3.1.1 | https://github.com/dataelement/bisheng/blob/main/docker/.env.example | read 2026-12-25
- Three critical RCE advisories published 2026-12-23, affected versions < 1.0.0, fixed in 1.0.0 | https://github.com/dataelement/bisheng/security/advisories | read 2026-12-25

## 3. Reasons for care
- README: the platform records conversation content and system operation logs for audit | https://github.com/dataelement/bisheng | read 2026-12-25
- No privacy policy found (bisheng.ai/privacy returned 404) | https://www.bisheng.ai | read 2026-12-25

## 4. Alternatives (and when each is better)
- FastGPT, MaxKB, Dify, WeKnora (existing reviews): choose by task and licence terms; not tested against each other

## 5. What our page adds
- Server floor and image-tag check before install, licence/commercial split, links to alternatives
