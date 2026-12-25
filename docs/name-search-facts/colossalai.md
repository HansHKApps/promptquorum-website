# Colossal-AI (read for /power-local-llm/colossalai-review)

## 1. Not said up front
- README lists Linux only and exact pins transformers==5.17.0, diffusers==0.40.0; Python 3.10-3.12 | https://github.com/hpcaitech/ColossalAI#installation | read 2026-12-25
- pip install builds no extensions by default; CUDA kernels compile at run time | https://github.com/hpcaitech/ColossalAI#installation | read 2026-12-25

## 2. Known problems
- Previous listed release v0.5.0 is dated 2025-06-04; v0.6.0 notes say full-time maintenance has resumed | https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0 | read 2026-12-25
- Multimodal additions labelled early experimental previews | https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0 | read 2026-12-25

## 3. Reasons for care
- README links to commercial GPU cloud offers | https://github.com/hpcaitech/ColossalAI | read 2026-12-25
- We found no privacy policy on colossalai.org; network traffic not inspected | https://colossalai.org/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- DeepSpeed (comparable library), Axolotl (config-driven fine-tuning), LitGPT (readable model code) | existing or same-batch PromptQuorum tiles | read 2026-12-25

## 5. What our page adds
- Version pins, platform limits and release status in one place (not tested)
