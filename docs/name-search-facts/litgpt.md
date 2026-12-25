# LitGPT (read for /power-local-llm/litgpt-review)

## 1. Not said up front
- Deploy tutorial: LitGPT does not require authentication by default | https://github.com/Lightning-AI/litgpt/blob/main/tutorials/deploy.md | read 2026-12-25
- `litgpt serve` calls server.run(port=port) with no host; LitServe's default host is 0.0.0.0 (source reading, not tested) | https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/server.py | read 2026-12-25
- LIT_SERVER_API_KEY turns on an X-API-Key check | https://github.com/Lightning-AI/LitServe/blob/main/src/litserve/auth.py | read 2026-12-25

## 2. Known problems
- PyPI served 0.5.13 (2026-07-03) while GitHub released v0.5.14 (2026-11-10) | https://pypi.org/project/litgpt/ | read 2026-12-25
- In 0.5.13 `requests` is only in the extra; 0.5.14 made it a core dependency ("CLI entrypoint calls it") | https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14 | read 2026-12-25

## 3. Reasons for care
- Some model downloads need an access token; weights come from Hugging Face | https://github.com/Lightning-AI/litgpt | read 2026-12-25
- LoRA tutorial example needs about 24 GB GPU memory; its table shows 6.35 GB with 4-bit | https://github.com/Lightning-AI/litgpt/blob/main/tutorials/finetune_lora.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- LLaMA-Factory (web UI), Unsloth (installers), H2O LLM Studio (web app; guide asks 128 GB system RAM) | existing PromptQuorum reviews

## 5. What our page adds
- Server default, version gap and memory figures in one place.
