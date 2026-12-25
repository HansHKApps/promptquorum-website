# TensorSharp (read for /power-local-llm/tensorsharp-review)

Original source: https://tensorsharp.ai

## 1. Not said up front
- The server listens on 0.0.0.0:5000 with no built-in authentication or TLS | https://github.com/zhongkaifu/TensorSharp#readme | read 2026-12-25
- The source tree runs ahead of the published packages | https://github.com/zhongkaifu/TensorSharp#readme | read 2026-12-25
## 2. Known problems
- Open issue #226: ggml_metal crash on a qwen35 hybrid model (2026-09-23) | https://github.com/zhongkaifu/TensorSharp/issues/226 | read 2026-12-25
- No privacy policy found (/privacy.html returns 404) | https://tensorsharp.ai/privacy.html | read 2026-12-25
## 3. Reasons for care
- Windows desktop packages are unsigned; program execution on Windows needs "Run without a sandbox", off by default | https://tensorsharp.ai/tensoragent.html | read 2026-12-25
- At least 12 GB system RAM for the smallest catalog models, 24 GB for image generation | https://tensorsharp.ai/tensoragent.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Ollama (simpler model runner)
- Shimmy (single-binary server)
- KoboldCpp (one-file runner with web UI)
## 5. What our page adds
- Network exposure, signing and memory facts in one place
## Freshness
- Release v2026.12.09 (2026-12-09) | https://github.com/zhongkaifu/TensorSharp/releases/latest | read 2026-12-25
- Newest substantive commit 2026-12-23 | https://github.com/zhongkaifu/TensorSharp/commits/main | read 2026-12-25
