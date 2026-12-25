# Reelsaw (read for /power-local-llm/reelsaw-review)

## 1. Not said up front
- A local CPU stack takes about as long as the video; a vendor stack about a fifth of its length (measured: 20-minute podcast, 20 minutes locally) | https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md | read 2026-12-25
- Small local models pick weak moments and write bland hooks; qwen2.5:14b, llama3.1 8b or gemma3 12b noticeably better | https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md | read 2026-12-25
- Installer default qwen2.5:14b (~9 GB) with 24 GB RAM or 12 GB GPU | https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md | read 2026-12-25
## 2. Known problems
- Docker on macOS has no CUDA; run Ollama natively for Metal, Speaches stays on CPU | https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md | read 2026-12-25
- Privacy policy shows a "[region]" placeholder; terms show "[the jurisdiction of the operator]" | https://reelsaw.com/privacy and https://reelsaw.com/terms | read 2026-12-25
## 3. Reasons for care
- Update check on by default (every 6 h, asks GitHub, no ids/usage); UPDATE_CHECK=false stops it | https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md | read 2026-12-25
- Link downloads use yt-dlp; docs describe cookie files and proxy pools for YouTube bot checks and age limits, and warn accounts can be flagged | https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md | read 2026-12-25
- Hosted service: 30-day source and 90-day clip retention; Deepgram and Anthropic (via Vercel AI Gateway) named as processors; policy does not apply to self-hosted copies | https://reelsaw.com/privacy | read 2026-12-25
- ee/ folders (billing) under a separate Reelsaw Enterprise License, not loaded unless REELSAW_EE=true | https://github.com/osbytes/reelsaw/blob/main/LICENSING.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenShorts (hosted plus self-host), AutoClip (desktop app), Short Video Factory (videos from own material) | /power-local-llm/openshorts-review | read 2026-12-25
## 5. What our page adds
- Local-mode speed and model-quality limits, update check default and hosted-policy gaps in one place; not tested by us.
