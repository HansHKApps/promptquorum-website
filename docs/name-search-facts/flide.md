# Flide (read for /power-local-llm/flide-review)

## 1. Not said up front
- The quick start server listens on all interfaces at port 8000; `--host 127.0.0.1` keeps it local | https://docs.flide.org/ | read 2026-12-25
- No authentication, API key or login is mentioned on the pages read (docs home, install page) | https://docs.flide.org/ | read 2026-12-25 (we found nothing, which is not proof there is none)
- Mac path: no images, video, Gemma 4, Qwen2.5, Qwen3, Qwen3.5 mixtures of experts, float8, LoRA adapters, session cache; needs Apple silicon M1+ and macOS 14+ | https://docs.flide.org/install/ | read 2026-12-25
- PyTorch 2.14 or 2.15 is installed with Flide; CUDA 12 drivers need the CUDA 12.6 PyTorch build first (2.15 is CUDA 13.2 only) | https://docs.flide.org/install/ | read 2026-12-25
## 2. Known problems
- User report: Flide 0.2.4 failed at startup on a Tesla T4 (shared memory 98304 > 65536 bytes); issue #88 open, PRs #87-#91 open on 2026-12-25 (status of fixes not checked) | https://github.com/OmniJev/Flide/issues/88 | read 2026-12-25
- AMD MI210 has no float8, so `--quantize fp8` stops at startup; Triton for ROCm needs gcc or clang | https://docs.flide.org/install/ | read 2026-12-25
## 3. Reasons for care
- Telemetry, data handling and the download source of model weights are not documented on the pages read | https://docs.flide.org/ | read 2026-12-25
- No privacy policy link, company, address or impressum on flide.org (footer: Docs, GitHub, PyPI; credits "Flide Team") | https://flide.org | read 2026-12-25
- Speed claims (up to 9.5x vLLM and SGLang; 10,000 emails in 28 s on one H200) are the project's own | https://github.com/OmniJev/Flide | read 2026-12-25
- Repository created 2026-10-24 (GitHub API), organisation account OmniJev | https://api.github.com/repos/OmniJev/Flide | read 2026-12-25
## 4. Alternatives (and when each is better)
- vLLM: general high-throughput serving, the speed baseline in Flide's README (PromptQuorum directory record)
- SGLang: structured serving for agent pipelines, also a baseline (PromptQuorum directory record)
- TensorRT-LLM: NVIDIA-optimised engine for NVIDIA GPU rigs (PromptQuorum directory record)
## 5. What our page adds
- Network default, platform limits and the open T4 startup report in one place; no hands-on testing.
