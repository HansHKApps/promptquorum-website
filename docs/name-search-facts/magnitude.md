# Magnitude (read for /power-local-llm/magnitude-review)

## 1. Not said up front
- macOS 15+, Windows 10 1809+, Linux glibc 2.34+ | https://docs.magnitude.dev/installation/macos , /installation/windows , /installation/linux | read 2026-12-25
- CUDA from NVIDIA Ampere (RTX 30) upwards; other GPUs Vulkan 1.3; Intel Macs CPU only | https://docs.magnitude.dev/hardware | read 2026-12-25
- Docker on a Mac runs on the CPU only | https://docs.magnitude.dev/installation/docker | read 2026-12-25

## 2. Known problems
- User report: far below estimated speed on M1 Max 64 GB (version 0.3.19, open) | https://github.com/magnitudedev/magnitude/issues/383 | read 2026-12-25
- User report: CUDA performance far below advertised (open) | https://github.com/magnitudedev/magnitude/issues/460 | read 2026-12-25
- User report: Vulkan model load failure (open) | https://github.com/magnitudedev/magnitude/issues/355 | read 2026-12-25

## 3. Reasons for care
- No privacy policy or terms page found (magnitude.dev/privacy and /terms: 404); website uses PostHog analytics | https://magnitude.dev | read 2026-12-25
- Speed figures are developer-reported | https://magnitude.dev/benchmarks | read 2026-12-25

## 4. Alternatives (and when each is better)
- Strata: another engine that places large models across GPU, RAM, SSD | /power-local-llm/strata-review
- KoboldCpp: portable runner with many settings | /power-local-llm/koboldcpp-review
- Lemonade: local server | /power-local-llm/lemonade-review
- Rapid-MLX: Mac-only MLX server | /power-local-llm/rapid-mlx-review

## 5. What our page adds
- System and GPU limits, open speed reports and the missing privacy page in one place.
