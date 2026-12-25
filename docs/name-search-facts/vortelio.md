# Vortelio (read for /power-local-llm/vortelio-review)

## 1. Not said up front
- Windows binary is unsigned: Smart App Control or SmartScreen can block it (WinError 4551); SignPath signing is only planned. | https://github.com/metiutek/Vortelio/blob/main/SIGNING.md | read 2026-12-25
- Setup is terminal-first: install uv, then `uv tool install "git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip"`, then `vortelio gui`; Python 3.10+ for pip/uv installs. Release 0.4.11 has plain executables (Windows about 15.6 MB, macOS, Linux) plus SHA256SUMS.txt, no Setup installer. | https://github.com/metiutek/Vortelio | read 2026-12-25
- GPU optional: LLM and audio run on CPU; image, video and 3D need CUDA, ROCm or Metal; video recommends 8 GB+ VRAM. | https://github.com/metiutek/Vortelio (README FAQ, docs) | read 2026-12-25

## 2. Known problems
- Website is stale against the repo: pricing page lists credit packs in EUR (250 credits for 2.50 EUR up to 7,000 for 50 EUR), sign-in and "AGPL-3.0" in the footer, while README says no paid tier, no account, no telemetry and CHANGELOG 0.4.11 says account, plans, Stripe and OpenRouter proxy were removed; LICENSE is Apache-2.0. | https://vortelio.netlify.app/pricing and https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md | read 2026-12-25
- PyPI listing shows a version that does not match 0.4.11, so no PyPI claim is made. | https://pypi.org | read 2026-12-25

## 3. Reasons for care
- LAN/home-server mode needs a key and uses plain HTTP; guide says trusted private network or VPN only, never forward the router port. | https://github.com/metiutek/Vortelio/blob/main/docs/lan.md | read 2026-12-25
- README: no telemetry, no account, chat history in browser localStorage, nothing sent unless a Cloud provider is enabled. Not checked by PromptQuorum. | https://github.com/metiutek/Vortelio | read 2026-12-25
- No privacy policy, imprint or company name found; README says independent developer from Italy; SECURITY.md contact is a GitHub user. HQ flag left unset. | https://github.com/metiutek/Vortelio | read 2026-12-25
- robots.txt on the website returns 404 (no restrictions). | https://vortelio.netlify.app/robots.txt | read 2026-12-25

## 4. Source and nugget
- originalSource: https://vortelio.netlify.app/
- nugget: the Windows binary is unsigned and setup starts with installing uv (SIGNING.md and README, read 2026-12-25).
- EN title: Vortelio Review: Unsigned Windows Binary, uv Setup
- Freshness: release 0.4.11 on 2026-12-22 (GitHub releases API); license Apache-2.0; stars 24.
