# LMCache (read for /power-local-llm/lmcache-review)

## 1. Not said up front
- Anonymous usage data is collected by default; LMCACHE_TRACK_USAGE=false or DO_NOT_TRACK=1 disables it; default endpoint http://stats.lmcache.ai:8080 | https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html | read 2026-12-25
- Installation prerequisites: Linux, Python 3.10-3.14, NVIDIA GPU (compute 7.0+), CUDA 12.1+; separate ROCm, Intel XPU, MUSA, RBLN builds | https://docs.lmcache.ai/getting_started/installation.html | read 2026-12-25

## 2. Known problems
- Several security advisories, some critical, published 13 Oct - 21 Dec 2026; patched versions 0.5.6, 0.5.7, 0.5.8; latest release 0.5.9 | https://github.com/LMCache/LMCache/security/advisories | read 2026-12-25

## 3. Reasons for care
- MP server: authentication is disabled when no API key is set; default --host localhost | https://docs.lmcache.ai/mp/configuration.html | read 2026-12-25
- No privacy policy page found in the lmcache.ai page sitemap | https://lmcache.ai/wp-sitemap-posts-page-1.xml | read 2026-12-25

## 4. Alternatives (and when each is better)
- llm-d (Kubernetes serving stack), NVIDIA Dynamo (distributed serving), vLLM alone (no external cache layer) | own reviews on this site | 2026-12-25

## 5. What our page adds
- Telemetry switch, hardware floor and fixed versions in one place
