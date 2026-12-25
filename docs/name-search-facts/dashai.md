# dashAI (read for /power-local-llm/dashai-review)

## 1. Not said up front
- Desktop installers ship CPU-only PyTorch and llama-cpp-python; GPU needs pip or Docker | https://github.com/DashAISoftware/dashAI#readme | read 2026-12-25
- Installers need AVX2 or Apple Silicon; no Intel Mac installer | https://www.dash-ai.com/download | read 2026-12-25
## 2. Known problems
- Without AVX2 the installed app crashes with "Illegal instruction" (project README) | https://github.com/DashAISoftware/dashAI#readme | read 2026-12-25
- llama-cpp-python is not installed automatically by pip | same | read 2026-12-25
## 3. Reasons for care
- FAQ says installers are not digitally signed yet; PR #958 adds macOS signing and notarisation | https://www.dash-ai.com/faq , https://github.com/DashAISoftware/dashAI/pull/958 | read 2026-12-25
- Update check asks GitHub for the latest release; can be disabled | https://github.com/DashAISoftware/dashAI/blob/production/DashAI/back/updates/checker.py | read 2026-12-25
- No privacy policy found (dash-ai.com/privacy and /terms are 404) | https://www.dash-ai.com/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Kiln (LLM projects and evals), H2O LLM Studio (no-code LLM fine-tuning), LLaMA Factory (fine-tuning framework) | /power-local-llm reviews | 2026-12-25
## 5. What our page adds
- CPU/GPU, signing and network facts from README, FAQ and release notes in one place
