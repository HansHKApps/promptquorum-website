# Kokon (read for /power-local-llm/kokon-review)

## 1. Not said up front
- The home page calls Kokon free with no limits; the README FAQ says the default model Qwen-Image 2.1 / Turbo is under the Qwen Research License (research and evaluation only, no commercial use, including selling or using commercially the images made with it); the code is AGPL-3.0 and the licence covers the code, not the images | https://github.com/GabrieleLozupone/kokon (README, FAQ "Can I use Kokon commercially?", section License) | read 2026-12-25
- The optional UltraSharp upscaler is CC BY-NC-SA 4.0, non-commercial only | README FAQ | read 2026-12-25
- Mac and Linux builds are beta; the Mac build is not notarized by Apple, macOS blocks it on first launch | README Install + https://kokon.app/ | read 2026-12-25

## 2. Known problems
- 0.14.0 known issue: flash attention on AMD RX 6000 cards | README | read 2026-12-25
- In-app testing was on Windows with NVIDIA (README note) | README | read 2026-12-25
- Beta GPU floor differs slightly: README badges NVIDIA 6 GB+ (6-8 GB beta), AMD 8 GB+, Intel Arc 12 GB+, Apple Silicon 16 GB; the site says Windows needs NVIDIA 12 GB (8 GB beta) | README, https://kokon.app/ | read 2026-12-25
- Intel Macs unsupported | README | read 2026-12-25

## 3. Reasons for care
- About 12 GB of models download on first run (engine from github.com, models from huggingface.co, SHA-256 checked); about 15 GB disk | https://kokon.app/ | read 2026-12-25
- Only two kinds of network request: setup downloads and a daily update check (latest.json from the GitHub release, can be turned off); editing, gallery, MCP and API use 127.0.0.1 | README "Privacy" | read 2026-12-25
- Server mode makes the app reachable on the local network (phone use) | README | read 2026-12-25
- AI marking: IPTC Digital Source Type metadata and an invisible TrustMark watermark on every image; README "Responsible use" asks users not to deceive, harass or impersonate or make images of someone without consent | README | read 2026-12-25
- Maker: Gabriele Lozupone (individual, "AI researcher", built with the help of Claude Code); no company, address or country; no privacy-policy page or imprint on kokon.app | https://kokon.app/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- ComfyUI: node-based, full control | /power-local-llm/comfyui-review
- Draw Things: Mac, iPhone, iPad image app | /power-local-llm/draw-things-review
- InvokeAI: canvas-style open-source studio | /power-local-llm/invokeai-review

## 5. What our page adds
- Image licence, requirements and data flow in one place, with three reviewed alternatives. No testing claim; no prices (free app).
- Freshness: GitHub Release v0.14.0 published 2026-12-21 (https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0); stale warning off. Licence AGPL-3.0, repo homepage kokon.app.
