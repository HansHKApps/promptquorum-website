# Bionic (read for /power-local-llm/bionic-gpt-review)

## 1. Not said up front
- The trial compose file sets a fixed login token (DANGER_JWT_OVERRIDE) and says not to expose it to the internet | https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml | read 2026-12-25
- Docker Compose install is for proofs of concept, not production | https://bionic-gpt.com/docs/running-locally/docker-compose/ | read 2026-12-25
## 2. Known problems
- Encryption at rest is in alpha testing; a lost key cannot be recovered | https://bionic-gpt.com/docs/guides/encryption-at-rest/ | read 2026-12-25
## 3. Reasons for care
- The runtime gives the model a run_bash tool and integrations to business systems | https://github.com/bionic-gpt/bionic-gpt | read 2026-12-25
## 4. Alternatives (and when each is better)
- Open WebUI, AnythingLLM, Onyx | PromptQuorum directory records | read 2026-12-25
## 5. What our page adds
- Difference between trial and production setup in one place
