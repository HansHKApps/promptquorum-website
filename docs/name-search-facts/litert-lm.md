# LiteRT-LM (read for /power-local-llm/litert-lm-review)

## 1. Not said up front
- The CLI runs .litertlm models (runtime, not a chat app) | https://developers.google.com/edge/litert-lm/cli | read 2026-12-25
- serve listens on 127.0.0.1:9379 by default | https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py | read 2026-12-25
## 2. Known problems (user reports, open on 2026-12-25)
- Scrambled digits on Adreno 840 GPU | https://github.com/google-ai-edge/LiteRT-LM/issues/4001 | read 2026-12-25
- Lost prefill chunks for Gemma 3 bundles on some NPUs | https://github.com/google-ai-edge/LiteRT-LM/issues/3508 | read 2026-12-25
- iOS GPU hang with Gemma 4 E4B | https://github.com/google-ai-edge/LiteRT-LM/issues/3087 | read 2026-12-25
- Python wheels require Python 3.11+ | https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0 | read 2026-12-25
## 3. Reasons for care
- Model downloads go through Hugging Face; model weights have own licenses | https://github.com/google-ai-edge/LiteRT-LM | read 2026-12-25
## 4. Alternatives (and when each is better)
- llama.cpp / KoboldCpp for GGUF; OpenLLM for server hosting; OlliteRT for a ready Android server | directory records | read 2026-12-25
## 5. What our page adds
- Format constraint, API maturity and open hardware reports in one place
