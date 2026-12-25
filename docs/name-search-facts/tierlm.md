# tierlm facts (read 2026-12-25)

## Sources
- https://tierlm.com/ (robots.txt allows all).
- https://github.com/EHTi-Chad/tierlm: README, LICENSE (MIT, Chad Jameson / EHTi), docs/GETTING_STARTED.md, docs/FAQ.md; release v0.9.12.

## Freshness
- Release v0.9.12 dated 2026-12-18; 138 commits since 2026-09-25. Not stale.

## original source
https://tierlm.com/

## nugget
Not code-signed (Windows SmartScreen warns) and an early-stage project that advises at least 32 GB RAM for models bigger than the GPU. Source: docs/FAQ.md and docs/GETTING_STARTED.md, read 2026-12-25.

## Facts used
- Windows 10/11 64-bit zips (CUDA, ROCm beta, Vulkan lite); Linux from source; no macOS build found.
- OpenAI-compatible API, Allow other devices switch + optional API key; workspace commands with Windows sandbox (can still read files elsewhere and use the network).
- No HQ: no company, address or country named. No privacy policy found. No prices.
- Note: the README states the code is written by an AI model under the developer's direction; intentionally omitted from the review text.

## Not verified
- No hands-on test; speed tables not reproduced; sandbox, network behaviour untested.
