# PMetal (read for /power-local-llm/pmetal-review)

## 1. Not said up front
- Apple Silicon only (M1 to M5 and later), macOS 14 or later; no Intel Mac, Windows or Linux | https://github.com/Epistates/pmetal#hardware-support | read 2026-12-25
- Models download from the Hugging Face Hub on first use | https://github.com/Epistates/pmetal#quick-start | read 2026-12-25
## 2. Known problems
- Core development tests on M1 (8 GB) and M4 (128 GB); no M5+ hardware in-house to validate NAX kernels | https://github.com/Epistates/pmetal#community-benchmarks--hardware-sponsorship | read 2026-12-25
- Neural Engine training (train --ane) marked experimental | README "Training methods" table | read 2026-12-25
- Version below 1.0 (release v0.9.1 of 2026-12-25); project website still shows v0.7.1 | https://github.com/Epistates/pmetal/releases and https://pmetal.io | read 2026-12-25
## 3. Reasons for care
- Homebrew formula builds from source; source build needs Xcode command line tools, Metal toolchain, CMake | README Installation | read 2026-12-25
- pmetal serve exposes OpenAI, Anthropic and Ollama-style endpoints and /admin; API keys and CORS origins optional | README "Server" | read 2026-12-25
- Licence MIT or Apache-2.0 at the user's option | https://github.com/Epistates/pmetal#license | read 2026-12-25
- No telemetry statement; Epistates privacy policy covers epistates.com and epistates.ai only; pmetal.io has no privacy page (404) | https://epistates.com/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- oMLX, vLLM-MLX (Apple Silicon servers), Unsloth (fine-tuning on more platforms) | our reviews | read 2026-12-25
## 5. What our page adds
- Apple-only scope, two-Mac test base, experimental ANE training and install paths in one place. HQ: US, from the Epistates privacy policy ("Epistates, Inc., a Delaware corporation"); pmetal.io names Epistates as publisher.
