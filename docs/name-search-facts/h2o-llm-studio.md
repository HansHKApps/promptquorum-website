# H2O LLM Studio (read for /power-local-llm/h2o-llm-studio-review)

## 1. Not said up front
- Setup guide lists 128GB+ system RAM as a minimum (256GB+ for larger models); the README does not mention it | https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio | read 2026-12-25
- Docker tag `latest` (the one the README pulls) was last pushed 2025-09-18; newest version tag v1.15.4 (2026-11-18); GitHub release is v1.15.7 | https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags | read 2026-12-25
- Default validation metric for causal language modeling is GPT (OpenAI API or OPENAI_API_BASE); switches to BLEU above GPT_EVAL_MAX=100 records | https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py and llm_studio/train.py | read 2026-12-25
## 2. Known problems
- Driver requirement differs: README says 580+, live docs setup page says 470.57.02+ | README / setup guide | read 2026-12-25
- Request for an HTTPS deployment guide open since 2023-07-26 | https://github.com/h2oai/h2o-llmstudio/issues/314 | read 2026-12-25
- 24 open issues (search API), including a request for RAM offloading (#989) | https://github.com/h2oai/h2o-llmstudio/issues | read 2026-12-25
- We found no published repository security advisory (empty GitHub advisories list); that is not proof there are no vulnerabilities | read 2026-12-25
## 3. Reasons for care
- README/setup docker command publishes port 10101 without a loopback address; Docker says published ports are reachable from outside the host by default | https://docs.docker.com/engine/network/port-publishing/ | read 2026-12-25
- Setup guide describes no login or HTTPS step (found nothing in the documentation folder) | read 2026-12-25
- Heap analytics code is off unless H2O_LLM_STUDIO_ENABLE_HEAP=True; app.toml.template (H2O AI Cloud) sets it True | llm_studio/app_utils/config.py, app.toml.template | read 2026-12-25
- FAQ: designed for a single user at a time | https://docs.h2o.ai/h2o-llmstudio/faqs | read 2026-12-25
## 4. Alternatives (and when each is better)
- LLaMA-Factory: GGUF/Ollama export, Mac/Windows/Linux (PromptQuorum directory record)
- Unsloth: memory-saving fine-tuning on a single consumer GPU (PromptQuorum directory record)
## 5. What our page adds
- Requirements, image-age, evaluation data flow and port exposure in one place.
- Note: https://h2o.ai/platform/ai-cloud/make/llm-studio now shows H2O Cascade, "successor to H2O Enterprise LLM Studio" (a different, commercial product) | read 2026-12-25
