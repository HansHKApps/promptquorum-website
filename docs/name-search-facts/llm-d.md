# llm-d (read for /power-local-llm/llm-d-review)

## 1. Not said up front
- Default quickstart expects 4 NVIDIA GPUs, 8 CPU and 96Gi per replica, reference H100 80 GB | https://llm-d.ai/docs/getting-started/quickstart | read 2026-12-25

## 2. Known problems
- Security advisories of 2026-12-10, one critical (batch gateway), patched in 1.1.0 | https://github.com/llm-d/llm-d/security/advisories | read 2026-12-25

## 3. Reasons for care
- Default images use CUDA 13.0 (driver R580+ normally); no Apple Silicon in accelerator table | https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- NVIDIA Dynamo, KServe, LLMKube, GPUStack | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Hardware floor, driver rule and fixed version, in 9 languages.
