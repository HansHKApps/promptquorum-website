# Diariz (read for /power-local-llm/diariz-review)

## 1. Not said up front
- About 9 GB of GPU memory at default settings (~9.2 GB measured on RTX 3090); 8 GB cards spill into system memory | https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md | read 2026-12-25
- Desktop apps are clients only; macOS app is an unsigned beta; release v0.273.6 attaches a Windows installer only | https://diariz.app/download and release page | read 2026-12-25
## 2. Known problems
- AMD ROCm support is experimental; CPU mode far slower | worker README | read 2026-12-25
## 3. Reasons for care
- Voiceprint weights trained on VoxCeleb (research / non-commercial); voiceprints are biometric data | https://github.com/kenhayward/Diariz | read 2026-12-25
- Transcript text goes to the configured OpenAI-compatible endpoint | same | read 2026-12-25
- Dual licence: AGPL-3.0, commercial licence for for-profit use without AGPL duties | https://diariz.app/licensing | read 2026-12-25
## 4. Alternatives (and when each is better)
- Meetily, OpenScribe, Vibe, Meetini | existing PromptQuorum reviews
## 5. What our page adds
- GPU memory need up front, client versus server split, licence and consent points.
