# AudioGhost (read for /power-local-llm/audioghost-ai-review)

## 1. Not said up front
- Sound descriptions must be in English, the only language SAM-Audio's text encoder understands | https://github.com/0x0funky/audioghost-ai/releases/tag/v1.4.0 | read 2026-12-25
- Meta's SAM License must be accepted before the first model download | https://github.com/0x0funky/audioghost-ai#readme | read 2026-12-25
- VRAM: 6 GB+ Small, 8 GB+ Base, 12 GB+ Large; Mac runs on CPU; Intel Macs unsupported | README | read 2026-12-25
## 2. Known problems
- Windows installer is beta and not code-signed | https://audioghost.suixu.ai/ | read 2026-12-25
- Open issue: install error on Windows 10 (#10, FFmpeg; README says v1.1 changed the installer) | https://github.com/0x0funky/audioghost-ai/issues/10 | read 2026-12-25
## 3. Reasons for care
- Desktop app never sends files to the maker; downloads from Hugging Face and checks GitHub | https://audioghost.suixu.ai/privacy | read 2026-12-25
- Cloud processes files in the United States, deletes projects 14 days after last change | https://audioghost.suixu.ai/privacy | read 2026-12-25
- SAM-Audio embeds an inaudible watermark; SAM License restricts uses | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Ultimate Vocal Remover: standard stems. Remiqora: music studio. iZotope RX: paid audio repair.
## 5. What our page adds
- English-only prompts, hardware limits, local vs Cloud split.
