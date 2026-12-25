# Rembg (read for /power-local-llm/rembg-review)

## 1. Not said up front
- Default model is bria-rmbg since v2.0.80; BRIA licence needs a paid agreement for commercial use although rembg is MIT | https://github.com/danielgatis/rembg#models | read 2026-12-25
- Default model file is about 1.02 GB | https://github.com/danielgatis/rembg#models | read 2026-12-25
- CPU Docker image about 1.6 GB, self-built CUDA image about 11 GB, without models | https://github.com/danielgatis/rembg | read 2026-12-25
## 2. Known problems
- README: -m u2net is faster but has blockier edges; alpha matting can struggle with hair | https://github.com/danielgatis/rembg | read 2026-12-25
## 3. Reasons for care
- Model card: open for non-commercial use only; gated | https://huggingface.co/briaai/RMBG-2.0 | read 2026-12-25
- withoutbg and atlascloud back ends send images to their servers | https://github.com/danielgatis/rembg | read 2026-12-25
- BEN3 weights also fall under the DINOv3 licence | https://github.com/danielgatis/rembg#models | read 2026-12-25
## 4. Alternatives (and when each is better)
- unbagrnd: graphical background remover; LocalSR and Upscayl: upscaling, not removal (our reviews and directory records)
## 5. What our page adds
- The default model's commercial licence limit stated first, in nine languages.
