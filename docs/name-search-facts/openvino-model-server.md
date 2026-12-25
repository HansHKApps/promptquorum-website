# OpenVINO Model Server (read for /power-local-llm/openvino-model-server-review)

## 1. Not said up front
- REST and gRPC bind to 0.0.0.0 by default | https://github.com/openvinotoolkit/model_server/blob/main/docs/parameters.md | read 2026-12-25
- No traffic encryption or access restriction on the endpoints; optional API key for generative /v3 endpoints | https://github.com/openvinotoolkit/model_server/blob/main/docs/security_considerations.md | read 2026-12-25
- GGUF support is a preview, text input only | https://github.com/openvinotoolkit/model_server/blob/main/demos/gguf/README.md | read 2026-12-25

## 2. Known problems
- User report, open: discrete GPU CL_OUT_OF_RESOURCES leaves servable listed as available while requests fail until restart | https://github.com/openvinotoolkit/model_server/issues/4469 | read 2026-12-25

## 3. Reasons for care
- Bind to 127.0.0.1 or use a reverse proxy for TLS and authorization | https://github.com/openvinotoolkit/model_server/blob/main/docs/security_considerations.md | read 2026-12-25
- Documented accelerators are Intel GPU/NPU; drivers installed separately | https://github.com/openvinotoolkit/model_server/blob/main/docs/accelerators.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- LMDeploy, Triton Inference Server (NVIDIA-oriented servers), candle-vllm (CUDA or Apple Metal) | existing PromptQuorum pages

## 5. What our page adds
- Network exposure default and the localhost fix on the first screen.
