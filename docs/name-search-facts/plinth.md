# Plinth (read for /power-local-llm/plinth-review)

## 1. Not said up front
- The Windows installer has no Authenticode signature; SmartScreen may warn; the maker says to check the SHA-256 on the release page. | https://github.com/Scorp1o117/plinth/blob/main/docs/install.md | read 2026-12-25
- There is no macOS version. Linux was tested on Ubuntu 24.04 in WSL2 only; other distributions and bare-metal Linux were not exercised. | README Requirements and limits | read 2026-12-25
- Strata, PolyStrata and Basalt were only run on one RTX 5070 Ti 16 GB with Qwen4-35B-A3B; AMD, Intel and CUDA 12 packages were downloaded, checked and unpacked but never run on those cards. | https://github.com/Scorp1o117/plinth/blob/main/docs/engines.md | read 2026-12-25
- The site is Chinese by default; English at https://plinth.sc117.org/?lang=en. | https://plinth.sc117.org | read 2026-12-25

## 2. Known problems
- Engines are unsigned builds; Windows may block them (Smart App Control, WDAC, AppLocker; os error 4551). | docs/install.md | read 2026-12-25
- Conversions are large: about 37 GB on Basalt, about 25 GB and an hour on Strata; PolyStrata maps about 11.5 GB into RAM. Downloads have no speed limit setting. | docs/install.md | read 2026-12-25
- Speed and memory shown in the app are estimates (maker's wording). | README | read 2026-12-25

## 3. Reasons for care
- LAN sharing is off by default; when on it needs no key by default, uses plain HTTP and accepts private addresses only. | https://github.com/Scorp1o117/plinth/blob/main/docs/network-and-privacy.md | read 2026-12-25
- Model downloads go through hf-mirror.com first by default, then huggingface.co (order changeable). | docs/network-and-privacy.md | read 2026-12-25
- "Zero telemetry, no accounts, no crash reporting" is the maker's statement; network traffic not inspected.
- One-person project (SECURITY.md); security reports go privately through GitHub.
- No privacy policy or impressum naming a country.

## 4. Alternatives (and when each is better)
- LM Studio (proprietary, free), Ollama (MIT), Jan (Apache 2.0 variant), Strata (MIT; one of Plinth's four engines) — all own tiles, Mac/Windows/Linux; Plinth has no Mac version.

## 5. What our page adds
- Unsigned installer, one-GPU test scope, sharing default and platform limits in one place, plus a list of what was not verified. No hands-on test.
