# vLLM-Omni (read for /power-local-llm/vllm-omni-review)

## 1. Not said up front
- vLLM-Omni depends on the matching major/minor vLLM release; 0.34.0 pairs with vLLM 0.34.0; main targets 0.35.0 | https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/ | read 2026-12-25
- Linux; Python 3.12 in the quickstart; no native Windows | https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/ | read 2026-12-25

## 2. Known problems
- 0.34.0 breaking change: Model Runner V2 required | https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0 | read 2026-12-25

## 3. Reasons for care
- Underlying vLLM collects anonymous usage data by default; opt-out VLLM_NO_USAGE_STATS=1 or DO_NOT_TRACK=1 | https://docs.vllm.ai/en/stable/usage/usage_stats.html | read 2026-12-25 (not verified how vLLM-Omni affects it)
- Qwen3-Omni-30B example verified on 2 x H100 | vLLM-Omni installation docs | read 2026-12-25

## 4. Alternatives (and when each is better)
- vLLM (text only), SGLang, LMDeploy | own pages | 2026-12-25

## 5. What our page adds
- Version pairing, platform limits, memory and telemetry note in one place
