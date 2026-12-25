# Synaplan (read for /power-local-llm/synaplan-review)

## 1. Not said up front
- Quickstart settings enable the Synaplan Demo: without an own key, an administrator's first message goes to web.synaplan.com (sending = consent); 14 days, 40 chat messages a day; usage metadata such as install ID kept 30 days; off in production and Helm deployments. | https://docs.synaplan.com/demo | read 2026-12-25
- The local-ai profile (Ollama) needs at least 16 GB RAM, double the quickstart figure. | https://github.com/metadist/synaplan/blob/main/docs/INSTALLATION.md | read 2026-12-25
- Phone apps default to the hosted service and can be pointed at an own instance. | https://docs.synaplan.com/ | read 2026-12-25

## 2. Known problems
- 6.4.1 fixes one high and one medium severity issue in every version up to 6.4.0. | https://github.com/metadist/synaplan/releases/tag/v6.4.1 | read 2026-12-25
- Synaplan Desktop has no installer (build from source). | https://github.com/metadist/synaplan | read 2026-12-25

## 3. Reasons for care
- The `make up` try-out stack uses a published admin login; servers should use the installer. | https://github.com/metadist/synaplan | read 2026-12-25
- With cloud providers or the demo, prompts and document parts leave the server. | https://docs.synaplan.com/demo | read 2026-12-25

## 4. Alternatives (and when each is better)
- AnythingLLM, kotaemon: smaller document chat. Onyx: enterprise search. Open WebUI: chat window with retrieval. | PromptQuorum directory records | read 2026-12-25

## 5. What our page adds
- Where first messages go, RAM for local models, security release and hosted pricing in one place.
