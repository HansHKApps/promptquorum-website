# MLX Studio / vMLX (read for /power-local-llm/mlx-studio-review)

Read 2026-12-25. No hands-on testing. robots.txt of mlx.studio and vmlx.net read first (allow all agents; only *.bak paths disallowed).

## 1. Not said up front
- The standalone `vmlx serve` defaults to host 0.0.0.0 (all network interfaces) and `--api-key` defaults to none; the README example shows the server at http://0.0.0.0:8000 | https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md , docs/guides/server.md and README | read 2026-12-25
- mlx.studio has no privacy policy, imprint or about page (/privacy, /imprint, /impressum, /about, /terms, /legal, /contact return 404; vmlx.net/privacy, /imprint, /about too) | https://mlx.studio/ | read 2026-12-25
- Footer credits "MLX Studio by Eric Jinho Jang"; the download page names ShieldStack LLC as the Developer ID signer; no address or country anywhere | https://mlx.studio/download/ | read 2026-12-25
- Intel Macs unsupported; local inference needs macOS 14.5 or later (14 or later for remote endpoints); 8 GB unified memory minimum, 16 GB or more recommended | https://mlx.studio/download/ | read 2026-12-25

## 2. Known problems
- Maker benchmark figures (speed-ups against LM Studio on an M3 Ultra with Llama 3.2 3B 4-bit, tokens per second on M5 Max and M5 Ultra Macs) are the maker's own; not repeated and not reproduced | https://mlx.studio/ | read 2026-12-25
- "Signed and notarized by Apple under Developer ID ShieldStack LLC" is the maker's statement on the download page; not checked | https://mlx.studio/download/ | read 2026-12-25
- Releases v1.6.101 and v1.6.102 (12-19), v1.6.103 (12-22), v1.6.104 (12-25); repository created 2026-02-18; a commit "prepare v1.6.105" landed 2026-12-25 | https://github.com/jjang-ai/vmlx/releases | read 2026-12-25

## 3. Reasons for care
- The 20 built-in tools include file read, write, edit, move, delete, shell execution, git and web search/fetch (DuckDuckGo, Brave); the site says workspace approval controls exist, not tested | https://mlx.studio/ | read 2026-12-25
- Remote OpenAI-compatible or Anthropic endpoints are optional; prompts then go to that provider | https://mlx.studio/ (FAQ) | read 2026-12-25
- SECURITY.md: secret settings (API keys) are write-only in the app's internal messaging; a past advisory about Hugging Face README rendering was fixed in 1.6.89 | https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md | read 2026-12-25
- License: Apache-2.0 (LICENSE, README badge) | https://github.com/jjang-ai/vmlx | read 2026-12-25
- Free with no subscription, no account, no paid tier (site FAQ) | https://mlx.studio/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- oMLX (/power-local-llm/omlx-review): MLX inference server with paged SSD caching for local coding agents; better when you want a server-first engine.
- Rapid-MLX (/power-local-llm/rapid-mlx-review): OpenAI-compatible engine as backend for coding tools; better for a lean backend.
- mlxcel (/power-local-llm/mlxcel-review): Rust runtime on Apple Silicon and NVIDIA CUDA; better when you also use Linux or Windows.
- LM Studio (/power-local-llm/lm-studio-review): mature closed-source desktop app; better for a long-established GUI on Windows and Linux too.
Source for the alternatives: the directory tiles of these apps (no hands-on comparison).

## 5. What our page adds
- The default server address and the missing privacy page and country in one place, the one-entry framing of app and engine, and the maker's speed claims attributed in general terms without repeating the figures.
