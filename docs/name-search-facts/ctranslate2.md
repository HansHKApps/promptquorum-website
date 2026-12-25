# CTranslate2 (read for /power-local-llm/ctranslate2-review)

## 1. Not said up front
- On Apple Silicon the MPS backend is experimental and opt-in; device="auto" always selects CPU | https://github.com/OpenNMT/CTranslate2#readme | read 2026-12-25
- Models must be converted before use | https://opennmt.net/CTranslate2/conversion.html | read 2026-12-25
- No API server in the library; README links a separate project | https://github.com/OpenNMT/CTranslate2#readme | read 2026-12-25
## 2. Known problems
- CUDA 13 support is an open request | https://github.com/OpenNMT/CTranslate2/issues/1933 | read 2026-12-25
- PyPI aarch64 wheels are CPU-only (Jetson needs a source build) | https://opennmt.net/CTranslate2/hardware_support.html | read 2026-12-25
- Documentation site still mentions cuDNN 8; repository guide says it is not required since 4.6.3 | https://opennmt.net/CTranslate2/installation.html , https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md | read 2026-12-25
- README benchmarks were measured with 3.6.0; update listed on the 5.0 roadmap | https://github.com/OpenNMT/CTranslate2/issues/2219 | read 2026-12-25
## 3. Reasons for care
- Model licences are separate from the engine's MIT licence (general point); converters can download from Hugging Face Hub | https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5 | read 2026-12-25
- We found no privacy policy on the documentation site and no telemetry statement in the pages read
## 4. Alternatives (and when each is better)
- OpenVINO (Intel hardware), LMDeploy (LLM serving on Linux), candle-vllm (OpenAI-compatible server) | existing PromptQuorum reviews
## 5. What our page adds
- One place for the per-platform GPU conditions, the Mac default and the missing server
