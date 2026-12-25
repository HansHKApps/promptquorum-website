# Triton Inference Server (read for /power-local-llm/triton-inference-server-review)

## 1. Not said up front
- Release 2.70.0 (2026-06-26) dropped the Windows server build and removed Windows from core build and docs | https://github.com/triton-inference-server/server/releases/tag/v2.70.0 | read 2026-12-25
- NVIDIA's product page still mentioned Windows binary releases when read (contradiction) | https://developer.nvidia.com/dynamo-triton | read 2026-12-25
- A model repository is needed | https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md | read 2026-12-25

## 2. Known problems
- 2.76.0: Python gRPC client needs protobuf>=7.35.1,<8.0 and grpcio>=1.86.0; TensorRT-LLM backend container not included | https://github.com/triton-inference-server/server/releases/tag/v2.76.0 | read 2026-12-25

## 3. Reasons for care
- Not to be exposed to untrusted networks; some backends run model-repository code without sandbox | https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Dynamo (LLM serving), KServe (Kubernetes), TensorRT-LLM (NVIDIA LLM library) | own pages | 2026-12-25

## 5. What our page adds
- Windows removal, upgrade breaks and deployment care in one place
