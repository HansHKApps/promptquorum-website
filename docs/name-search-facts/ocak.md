# Ocak (read for /power-local-llm/ocak-review)

## 1. Not said up front
- The site FAQ says there is no macOS or Apple Silicon (Metal) backend and no ARM64 binary; only Windows and Linux on x86-64 are offered. | https://ocak.mechres.dev/ | read 2026-12-25
- The prebuilt binaries require a Vulkan 1.3 driver (or `--backend cpu`); the Vulkan backend needs shaderFloat16, shaderInt8 and 8-bit storage; older cards such as the GTX 750 Ti are rejected. | https://github.com/Mechres/ocak | read 2026-12-25
- The one-line installers pipe `install.sh` / `install.ps1` from GitHub into the shell and check `SHA256SUMS.txt`. | https://github.com/Mechres/ocak | read 2026-12-25
- Models outside the 43 listed architectures are served through a managed `llama-server` bridge if a local llama.cpp build exists. | https://github.com/Mechres/ocak | read 2026-12-25

## 2. Known problems
- The v0.19.0 release notes say Windows, NVIDIA and Intel were not tested by the maker for that release. | https://github.com/Mechres/ocak/releases/tag/v0.19.0 | read 2026-12-25
- The site page showed version 0.17.0 while GitHub Releases lists v0.19.0 (25 December 2026). | https://ocak.mechres.dev/ ; https://github.com/Mechres/ocak/releases | read 2026-12-25
- Open issues include a device-lost error on an RDNA4 card (#8), a Vulkan out-of-memory report (#21) and a request for ARM builds of the CPU version (#29). | https://github.com/Mechres/ocak/issues | read 2026-12-25
- Benchmarks and the llama.cpp comparison come from the maker's own machine (Ryzen 5 5600, RX 6700 XT 12 GB, Linux). | https://github.com/Mechres/ocak | read 2026-12-25

## 3. Reasons for care
- Site FAQ: "zero telemetry or background network calls"; contacts huggingface.co only on pull, assess or download. | https://ocak.mechres.dev/ | read 2026-12-25
- Server security: listens on 127.0.0.1, Host-header loopback check, optional `--api-key`, non-loopback binding needs a key. | https://github.com/Mechres/ocak/blob/master/docs/SERVER.md | read 2026-12-25
- `ocak connect` keeps a `.ocak-backup` copy before changing Claude Code, OpenCode or Pi settings; Codex unsupported. | https://github.com/Mechres/ocak | read 2026-12-25
- No privacy policy, terms, about or imprint page found (404), so no HQ country. | https://ocak.mechres.dev/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- KoboldCpp: llama.cpp-based, runs on more platforms. | /power-local-llm/koboldcpp-review
- Lemonade: OpenAI-compatible local server tuned for AMD. | /power-local-llm/lemonade-review
- candle-vllm: another Rust inference server. | /power-local-llm/candle-vllm-review
- Ollama: command-line runtime with a model library. | /power-local-llm/ollama-review

## 5. What our page adds
- The platform limits (no Mac/ARM), the Vulkan 1.3 requirement, the install-script caveat, the version difference between site and GitHub and a comparison with four reviewed tools.
