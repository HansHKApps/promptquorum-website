# GoModel (read for /power-local-llm/gomodel-review)

## 1. Not said up front
- Without a master key GoModel accepts any request | https://github.com/ENTERPILOT/GoModel#readme | read 2026-12-25
- Request logging with full bodies on by default, 30 days retention | https://github.com/ENTERPILOT/GoModel/blob/main/.env.template | read 2026-12-25
- Daily update check (version, distribution, random install id) and model catalog download by default; GOMODEL_OFFLINE=true disables | https://github.com/ENTERPILOT/GoModel/blob/main/.env.template | read 2026-12-25

## 2. Known problems
- No specific defect claim made; budgets can be overshot by in-flight requests (README) | https://github.com/ENTERPILOT/GoModel#readme | read 2026-12-25

## 3. Reasons for care
- ChatGPT (Codex backend) and GitHub Copilot provider routes: check provider terms | https://github.com/ENTERPILOT/GoModel#readme | read 2026-12-25
- Requests routed to cloud providers leave the machine | https://github.com/ENTERPILOT/GoModel#readme | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM, Manifest LLM Gateway, Bifrost | existing PromptQuorum pages

## 5. What our page adds
- Master-key and body-logging defaults on the first screen, with the offline switch.
