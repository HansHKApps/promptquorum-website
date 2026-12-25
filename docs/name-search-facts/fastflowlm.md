# FastFlowLM (read for /power-local-llm/fastflowlm-review)

## 1. Not said up front
- NPU models need an XDNA2 chip; Ryzen AI 7000/8000/200 (XDNA1) are not supported for NPU models | https://fastflowlm.com/docs/install_lin/ | read 2026-12-25
- No server route has authentication | https://fastflowlm.com/docs/instructions/server/ | read 2026-12-25
- The program checks for a newer version at startup unless FLM_DISABLE_UPDATE_CHECK=1 | https://fastflowlm.com/docs/instructions/server/ | read 2026-12-25
## 2. Known problems
- XDNA1 support is an open request | https://github.com/ROCm/FastFlowLM/issues/567 | read 2026-12-25
- The Windows guide says Windows may show "Windows protected your PC" during installation | https://fastflowlm.com/docs/install_win/ | read 2026-12-25
- The GPU backend in the Linux packages is labeled a preview | https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17 | read 2026-12-25
## 3. Reasons for care
- Opening CORS to all origins or binding beyond 127.0.0.1 exposes an unauthenticated server | https://fastflowlm.com/docs/instructions/server/ | read 2026-12-25
- Model licences are separate from the runtime's MIT licence (general point) | https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt | read 2026-12-25
## 4. Alternatives (and when each is better)
- Lemonade (bundles several engines), OpenVINO (Intel hardware), llama.cpp (wide hardware range) | existing PromptQuorum pages
## 5. What our page adds
- One place for the chip generation limit, driver requirement and unauthenticated server
