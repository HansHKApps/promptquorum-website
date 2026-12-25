# Flyx (read for /power-local-llm/flyx-review)

## 1. Not said up front
- NVIDIA GPUs only (GeForce RTX 30, 40 and 50, L4, L40S, A100, H100), one GPU per process, driver 580 or newer; no AMD, Apple silicon or CPU-only mode named | https://github.com/enwove/flyx | read 2026-12-25
- The product page (~50 MB binary, tuning tables for 11 GPUs, shorter model list, no MoE or vision) is older than the README (~77 MB, 23 GPUs, many more architectures) | https://enwove.ai/product/flyx and the README | read 2026-12-25
## 2. Known problems
- None found in the pages read.
## 3. Reasons for care
- Server listens on 127.0.0.1 by default; --host 0.0.0.0 or the dashboard LAN switch opens it, then --api-key advised; --no-auth exists for trusted LANs | https://github.com/enwove/flyx/blob/main/docs/server.md, SECURITY.md | read 2026-12-25
- No privacy policy, imprint or postal address on enwove.ai | https://enwove.ai | read 2026-12-25
- All speed and accuracy figures are the project's own | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- llama.cpp: portable C++ engine incl. Apple silicon and CPU (PromptQuorum directory record)
- vLLM: high-throughput serving for multi-user GPU deployments (PromptQuorum directory record)
- TensorRT-LLM: NVIDIA-optimized inference (PromptQuorum directory record)
## 5. What our page adds
- The hardware limit, the page-versus-README mismatch and the network default in one place.
