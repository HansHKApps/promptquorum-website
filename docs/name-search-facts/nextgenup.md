# NextGenUp (read for /power-local-llm/nextgenup-review)

## 1. Not said up front
- GFPGAN face model (about 340 MB) is not bundled in the desktop installer; the website calls it bundled | https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec | read 2026-12-25
- Server-side AI tools request only the CPU provider | https://github.com/riponcm/nextgenUp/blob/main/ai_engine.py | read 2026-12-25
- Self-hosted web mode binds 0.0.0.0 by default | https://github.com/riponcm/nextgenUp/blob/main/app.py | read 2026-12-25
## 2. Known problems
- Website lists a .deb package; release v1.3.0 assets contain none | https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0 | read 2026-12-25
## 3. Reasons for care
- No password or login option found in app.py for the web mode | app.py | read 2026-12-25
- Android policy (11 November 2026): no data collected; names no country | https://matily.org/nextgenup/privacy-policy-android | read 2026-12-25
- Licence MIT; bundled FFmpeg GPL | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Upscayl (images only), LocalSR (includes iOS), chaiNNer (own pipelines) | /power-local-llm reviews
## 5. What our page adds
- Face model, CPU-only server tools and network default in one place
