# Mix Studio (read for /power-local-llm/mix-studio-review)

## 1. Not said up front
- Needs a working ComfyUI, Git and Node.js 22 or newer; every platform installs as a Git checkout, not a packaged app | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
- Full workflow set on Windows with NVIDIA; Apple silicon gets a Metal subset (MiniMax H3, LTX 2.5, Wan 2.2, SCAIL 2 unavailable); AMD ROCm experimental | https://github.com/BlackMixture/Mix-Studio | read 2026-12-25
- Lowest guided VRAM tier 4 GB (offloaded Flux 2 Klein 4B edit); 16 GB recommended for images, 24 GB for video; no cutoff enforced | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
- Remote prompt providers (OpenAI, Gemini) can receive prompts and images; smart voice input uses OpenAI even with a local planner | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
- API keys saved in Preferences stored as plain text in data/settings.json | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
- PostHog analytics on by default after a first-run notice (App_Launched, Generation_Started with a public model label); off under Settings, General | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
## 2. Known problems
- Memory crashes on Windows with pinned memory (issue 79), workaround via ComfyUI flags | https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md | read 2026-12-25
- Qwen Image 2.1 weights are research-only; some Hugging Face files need license acceptance; photo-to-3D is experimental | https://github.com/BlackMixture/Mix-Studio | read 2026-12-25
## 3. Reasons for care
- Repo created 2026-07-04 (about six months old); release v1.3.1 on 2026-12-25 | https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1 | read 2026-12-25
- Paid Windows Standalone beta (Patreon, unsigned) is a separate edition, not reviewed | https://blackmixture.github.io/Mix-Studio/ | read 2026-12-25
- No privacy policy, terms or imprint found; contact page shows a P.O. Box in Atlanta, Georgia, no country named | https://blackmixture.com/contact-us | read 2026-12-25
- blackmixture.com home is a course sales page; Mix Studio is listed at /ai-tools | https://blackmixture.com/ai-tools | read 2026-12-25
## 4. Alternatives (and when each is better)
- ComfyUI (the engine itself), InvokeAI (own canvas and engine, no ComfyUI), Stability Matrix (package manager for several image UIs)
## 5. What our page adds
- ComfyUI dependency, VRAM tiers, data flow and platform limits in one place; no hands-on test claimed
