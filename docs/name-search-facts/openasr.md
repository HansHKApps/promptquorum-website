# OpenASR (read for /power-local-llm/openasr-review)

Original source: https://openasr.org

## 1. Not said up front
- The desktop apps are closed source; only engine, CLI and server are Apache-2.0 | https://openasr.org/docs/current-status/ | read 2026-12-25
- Optional text refinement and translation send the recognized text to the chosen provider | https://openasr.org/privacy/ | read 2026-12-25
- Project says it is pre-v1 | https://github.com/QuintinShaw/openasr#readme | read 2026-12-25
## 2. Known problems
- Open issue #565: Qwen3-ASR 1.7B cannot be set as default on a 10 GB CUDA GPU (2026-12-24) | https://github.com/QuintinShaw/openasr/issues/565 | read 2026-12-25
- Open issue #566: forced aligner download prompt although installed (2026-12-24) | https://github.com/QuintinShaw/openasr/issues/566 | read 2026-12-25
## 3. Reasons for care
- No Linux desktop app, no Windows on ARM; macOS 13.3+ on Apple silicon | https://openasr.org/docs/desktop/ | read 2026-12-25
- No terms page or company imprint found | https://openasr.org/terms/ | read 2026-12-25
- Forced alignment does not support Japanese or Korean | https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Vibe (open-source desktop app including Linux)
- Handy (small open-source dictation)
- whisper.cpp (engine only)
## 5. What our page adds
- Open-versus-closed, network and platform facts in one place
## Freshness
- desktop-v0.2.2 (2026-12-19), core v0.2.7 (2026-12-24) | https://github.com/QuintinShaw/openasr/releases | read 2026-12-25
- Newest commit 2026-12-25 | https://github.com/QuintinShaw/openasr/commits/main | read 2026-12-25
