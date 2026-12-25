# Axolotl (read for /power-local-llm/axolotl-review)

## 1. Not said up front
- Telemetry is enabled by default (opt-out: AXOLOTL_DO_NOT_TRACK=1 or DO_NOT_TRACK=1) | https://docs.axolotl.ai/docs/telemetry.html | read 2026-12-25
- Start-up pauses 10 seconds until the telemetry choice is set explicitly | https://docs.axolotl.ai/docs/telemetry.html | read 2026-12-25
- Data goes to PostHog; maker says no personal data | https://docs.axolotl.ai/docs/telemetry.html | read 2026-12-25

## 2. Known problems
- Release 0.22.0 changes the default loss in async GRPO, loss curves differ | https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0 | read 2026-12-25

## 3. Reasons for care
- Requirements name NVIDIA or AMD GPUs; macOS source install listed without an Apple GPU; Windows via WSL2 or Docker | https://docs.axolotl.ai/docs/installation.html | read 2026-12-25
- No privacy policy or terms found on axolotl.ai (404) | https://axolotl.ai | read 2026-12-25

## 4. Alternatives (and when each is better)
- LLaMA Factory: web UI. H2O LLM Studio: no-code web app. Kiln: evals plus fine-tuning desktop app.

## 5. What our page adds
- Telemetry opt-out, hardware needs and release changes in one place.
