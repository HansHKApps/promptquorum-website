# OpenVINO (read for /power-local-llm/openvino-review)

## 1. Not said up front
- Anonymous telemetry is collected by default; `opt_in_out --opt_out` stops it; Google Analytics; max 14 months retention | https://docs.openvino.ai/2026/about-openvino/additional-resources/telemetry.html | read 2026-12-25

## 2. Known problems
- Release 2026.5.1 notes list NPU accuracy and performance fixes; no open-issue survey was done | https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1 | read 2026-12-25

## 3. Reasons for care
- GPU and NPU drivers are not included | https://docs.openvino.ai/2026/about-openvino/release-notes-openvino/system-requirements.html | read 2026-12-25
- Listed GPUs are Intel (Windows, Linux); Apple silicon listed for CPU only | same page | read 2026-12-25

## 4. Alternatives (and when each is better)
- llama.cpp (GGUF, Apple silicon and GPUs), LMDeploy (Linux/CUDA serving), candle-vllm (CUDA/Metal server) | existing PromptQuorum pages

## 5. What our page adds
- Telemetry default with opt-out command, and hardware limits, on the first screen.
