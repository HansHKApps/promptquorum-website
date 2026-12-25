# FlashInfer (read for /power-local-llm/flashinfer-review)

## 1. Not said up front
- Pre-built kernel wheels are tied to one flashinfer-python version; upgrading does not upgrade them; old wheels ignored until flashinfer download-kernels is rerun | https://docs.flashinfer.ai/installation.html | read 2026-12-25
- Linux only; Python 3.11-3.14; CUDA 12.9, 13.0, 13.4, 13.5 | same | read 2026-12-25

## 2. Known problems
- flashinfer-cubin 0.6.13 was the last release on PyPI; a plain pip install gets that stale wheel | same | read 2026-12-25
- No published GitHub security advisories returned | GitHub API | read 2026-12-25

## 3. Reasons for care
- Default download-kernels fetches several GB; offline machines can fail to load kernels with mismatched wheels | installation page | read 2026-12-25

## 4. Alternatives (and when each is better)
- A ready serving engine (vLLM, SGLang, TensorRT-LLM) when you only want to run a model | own pages | 2026-12-25

## 5. What our page adds
- Upgrade step, stale PyPI package and system limits in one place
