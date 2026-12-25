# Ludwig (read for /power-local-llm/ludwig-review)

## 1. Not said up front
- generate_config sends task description and schema to Anthropic (default) or OpenAI | https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py | read 2026-12-25
- LLM example asks for a GPU with at least 12 GiB VRAM | https://ludwig.ai/latest/getting_started/llm_finetuning/ | read 2026-12-25
- Apple Metal support is experimental | https://ludwig.ai/latest/user_guide/gpus/ | read 2026-12-25

## 2. Known problems
- 0.18.5 fixes six security problems; Ray multi-worker training had not synchronized | https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5 | read 2026-12-25

## 3. Reasons for care
- Base models keep their own licences; several releases within days | https://github.com/ludwig-ai/ludwig/releases | read 2026-12-25

## 4. Alternatives (and when each is better)
- Unsloth, LLaMA Factory (web UI), H2O LLM Studio (no-code) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- The cloud call in generate_config, hardware needs and upgrade cautions in one place.
