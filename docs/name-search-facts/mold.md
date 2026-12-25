# Mold (read for /power-local-llm/mold-review)

## 1. Not said up front
- The published Windows installer is CPU and remote-hosts only; local generation needs a CUDA build (or Metal on macOS) | https://github.com/utensils/mold (README, Mold Studio / Windows) | read 2026-12-25
- Mold Studio for Mac needs Apple Silicon and macOS 26+; Mold Desktop for Mac needs macOS 12+ | https://github.com/utensils/mold (README) | read 2026-12-25
- Video memory in default mode: about 5 GB (FLUX.2 Klein Q4), about 10 GB (FLUX.1 Dev Q4), about 26 GB (FLUX.1 Dev BF16) | https://utensils.io/mold/models/ | read 2026-12-25
## 2. Known problems
- Windows installer is self-signed; README says to verify and trust its certificate first, SmartScreen is not suppressed | https://github.com/utensils/mold (README) | read 2026-12-25
- Framewise video upscale needs ffmpeg and ffprobe on PATH for raw binary installs | https://github.com/utensils/mold (README) | read 2026-12-25
## 3. Reasons for care
- Model weights keep own licenses: Qwen Image 2.1 non-commercial; InsightFace identity weights non-commercial research only | https://github.com/utensils/mold (README, What it supports and License) | read 2026-12-25
- README lists identity photos and lip dub among features (not the main function; review adds a consent/legal caution) | https://github.com/utensils/mold (README) | read 2026-12-25
- Maker not named: no company, address or country on site or privacy page (we found nothing; not "there is none") | https://utensils.io/mold/privacy | read 2026-12-25
- Privacy page effective 2026-10-11: no central account, hosted generation, ad or analytics service; earlier docs loaded Google Analytics (removed); servers may contact Hugging Face and Civitai | https://utensils.io/mold/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- ComfyUI (node-based workflows) | /power-local-llm/comfyui-review | read 2026-12-25
- Stable Diffusion WebUI Forge (optimized WebUI fork) | /power-local-llm/stable-diffusion-forge-review | read 2026-12-25
- DiffusionBee (one-click Mac app) | /power-local-llm/diffusionbee-review | read 2026-12-25
- Draw Things (on-device Mac and iOS) | /power-local-llm/draw-things-review | read 2026-12-25
## 5. What our page adds
- Hardware and platform limits in one place, per-model licence cautions, privacy statements attributed, alternatives; no hands-on testing.
