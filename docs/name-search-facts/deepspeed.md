# DeepSpeed (read for /power-local-llm/deepspeed-review)

## 1. Not said up front
- C++/CUDA extensions are compiled just in time by default; PyTorch must be installed first | https://www.deepspeed.ai/tutorials/advanced-install/ | read 2026-12-25
- A CUDA or ROCm compiler is listed as a requirement | https://github.com/deepspeedai/DeepSpeed | read 2026-12-25

## 2. Known problems
- Windows: async IO and GDS not supported | https://github.com/deepspeedai/DeepSpeed#windows | read 2026-12-25
- "no kernel image is available" error when extensions were built for another card | https://www.deepspeed.ai/tutorials/advanced-install/ | read 2026-12-25
- Shared torch_extensions cache can clash between virtual environments | https://www.deepspeed.ai/tutorials/advanced-install/ | read 2026-12-25

## 3. Reasons for care
- We found no privacy policy on deepspeed.ai; network traffic not inspected | https://www.deepspeed.ai/ | read 2026-12-25
- Licence Apache-2.0 | https://github.com/deepspeedai/DeepSpeed | read 2026-12-25

## 4. Alternatives (and when each is better)
- Axolotl (config file) and LLaMA Factory (web interface) when no own training code is wanted; LitGPT for readable model code; Unsloth for a desktop app | existing PromptQuorum tiles | read 2026-12-25

## 5. What our page adds
- Install and platform pitfalls, release status and alternatives in one place (not tested)
