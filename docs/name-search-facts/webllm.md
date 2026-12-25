# WebLLM (read for /power-local-llm/webllm-review)

## 1. Not said up front
- Weights download from Hugging Face, model libraries from raw.githubusercontent.com on first use | https://github.com/mlc-ai/web-llm/blob/main/src/config.ts | read 2026-12-25
- Integrity hashes are optional; prebuilt model records set none | src/config.ts | read 2026-12-25
## 2. Known problems
- Function calling is marked work in progress | README | read 2026-12-25
## 3. Reasons for care
- vram_required_MB estimates range from about 239 to 31153 across 181 entries | src/config.ts | read 2026-12-25
## 4. Alternatives (and when each is better)
- MLC LLM (native), llama.cpp, Ollama (local server)
## 5. What our page adds
- Download sources and memory figures in one place
