# Aurora SRE (read for /power-local-llm/aurora-sre-review)

Original source: https://github.com/Arvo-AI/aurora

## 1. Not said up front
- The homepage setup instruction installs a CLI (npm package aurora-sre) whose default server is the hosted https://aurora-ai.net; the CLI README says the thinking stays on the server and the output of each read-only command is sent back | https://github.com/Arvo-AI/aurora/tree/main/cli | read 2026-12-25
- Docker Compose installs keep pod isolation off and run agent commands inside the Aurora containers; the Helm chart turns it on | https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md | read 2026-12-25
- Default LLM provider mode is openrouter (cloud); Ollama needs .env changes | https://github.com/Arvo-AI/aurora/blob/main/.env.example | read 2026-12-25

## 2. Known problems
- llm-providers.md lists llama3.2 (3B) as fast but with limited tool calling | repo docs | read 2026-12-25

## 3. Reasons for care
- An agent with cloud credentials; give it read-only roles (our judgement)

## 4. Alternatives (and when each is better)
- goose: general agent on your own machine
- Agent Zero: agent framework with its own Linux environment

## 5. What our page adds
- Hosted versus self-hosted setup path, and where commands run under Docker Compose

## Freshness
- Release v1.5.40, 2026-12-21 | https://github.com/Arvo-AI/aurora/releases/tag/v1.5.40
- Last substantive commit 2026-12-24 | https://github.com/Arvo-AI/aurora/commits/main
