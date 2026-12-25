# Nextcloud Assistant (read for /power-local-llm/nextcloud-assistant-review)

## 1. Not said up front
- The Assistant has no model; features need backend apps (llm2, OpenAI and LocalAI integration, watsonx) | https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html | read 2026-12-25
- llm2: NVIDIA GPU 8 GB VRAM or CPU, 12 GB RAM, x86_64 AVX2, CUDA 12.4+, External App via AppAPI 3.1.0+ | https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html | read 2026-12-25
- Background jobs run every 5 minutes by default; workers speed up pickup | https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html | read 2026-12-25
- Pricing page lists Nextcloud Assistant in Enterprise Ultimate | https://nextcloud.com/pricing/ | read 2026-12-25
## 2. Known problems
- Open issue 454 (2026-02-09): users report AI chat never answering with OpenAI/Ollama setups (user reports) | https://github.com/nextcloud/assistant/issues/454 | read 2026-12-25
- llm2 cannot be scaled yet; about 1,000 requests/hour is theoretical; language correctness outside English can be poor | app_llm2 page | read 2026-12-25
## 3. Reasons for care
- External services receive task input; integration_openai stays on premises only with a self-hosted service; tasks stored in the database, deleted after 6 months | overview page | read 2026-12-25
- Context Agent tools can create, change and delete items (tasks, deck cards, collective pages) | https://docs.nextcloud.com/server/latest/user_manual/ai_assistant.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Khoj (no Nextcloud server needed), Onyx (search across company sources), Leon AI (personal assistant with skills) | existing PromptQuorum reviews
## 5. What our page adds
- Backend requirements, data flow and pricing-page listing in one place.
