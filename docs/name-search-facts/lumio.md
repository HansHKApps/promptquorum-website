# Lumio (read for /power-local-llm/lumio-review)

## 1. Not said up front
- AI auto-tagging (CLIP) is optional, disabled in the standard worker, and needs an extra compose file; the home page read does not mention AI | https://github.com/markusthiel/lumio/blob/main/docs/ML.md | read 2026-12-25
- The AI worker adds about 2 vCPU and 4 GB RAM and downloads the CLIP model (about 150 MB) from Hugging Face on first start | https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md and ML.md | read 2026-12-25
- License is FSL-1.1-ALv2 (source-available, not OSI open source); each version becomes Apache-2.0 two years after release; competing hosted services need a commercial license | https://github.com/markusthiel/lumio (README) | read 2026-12-25
- Updates require a Postgres dump first | https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md | read 2026-12-25
## 2. Known problems
- GPU acceleration is NVIDIA-only on amd64; on ARM the tagging runs on CPU (1 to 3 s per image per the ML guide, not measured by us) | ML.md | read 2026-12-25
- Docker Desktop on Apple Silicon Macs is for testing, not production | REQUIREMENTS.md | read 2026-12-25
- Repository created 2026-05-31; v1.0.0, v1.1.0 and v1.2.0 all published 2026-12-22 | https://github.com/markusthiel/lumio/releases | read 2026-12-25
## 3. Reasons for care
- The privacy policy on lumio-app.de covers the website only, not self-run installs; Stripe payments and webhooks send data to those services when enabled | https://lumio-app.de/datenschutz/ | read 2026-12-25
- Lumio Cloud (lumio-cloud.de) is a separate paid hosted service, not read | https://lumio-app.de | read 2026-12-25
- HQ: impressum names STRUEX UG (haftungsbeschränkt), Hohenstaufenstraße 24a, 69412 Eberbach, Deutschland (flag DE) | https://lumio-app.de/impressum/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Immich, PhotoPrism, LibrePhotos, Photoview: personal libraries rather than client review galleries; see their tiles and reviews on this site | our assessment from existing tiles
## 5. What our page adds
- The real cost of the optional AI worker, the license limits and a comparison with personal photo libraries
