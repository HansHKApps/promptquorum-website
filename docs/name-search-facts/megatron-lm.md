# Megatron-LM (read for /power-local-llm/megatron-lm-review)

## 1. Not said up front
- pip install megatron-core gives the library; the repository must be cloned for examples | https://docs.nvidia.com/megatron/install | read 2026-12-25
- Python >= 3.12, PyTorch >= 2.6.0; FP8 needs Hopper, Ada or Blackwell | https://docs.nvidia.com/megatron/install | read 2026-12-25
- Quickstart examples use two and eight GPUs | https://docs.nvidia.com/megatron/quickstart | read 2026-12-25

## 2. Known problems
- Source builds can run out of memory (MAX_JOBS); dev extras can take 20+ minutes | https://docs.nvidia.com/megatron/install | read 2026-12-25
- 0.21.0 release notes deprecate some components and announce more | https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0 | read 2026-12-25

## 3. Reasons for care
- LICENSE opens with three-clause BSD-style NVIDIA terms plus third-party licences; README badge reads Apache | https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE | read 2026-12-25
- Optional training extras include Weights & Biases | https://docs.nvidia.com/megatron/install | read 2026-12-25

## 4. Alternatives (and when each is better)
- DeepSpeed (own training loop), Colossal-AI (parallel training system), Axolotl (config-driven fine-tuning) | existing or same-batch PromptQuorum tiles | read 2026-12-25

## 5. What our page adds
- Package versus repository split, hardware needs and licence in one place (not tested)
