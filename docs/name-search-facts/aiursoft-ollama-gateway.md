# Aiursoft Ollama Gateway (read for /power-local-llm/aiursoft-ollama-gateway-review)

## 1. Not said up front
- A fresh install creates user admin / admin@default.com with a fixed published password | https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs | read 2026-12-25
- Request logging middleware writes up to 500 characters of each request body to the application log | https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs | read 2026-12-25
- ClickHouse audit is disabled by default; AllowRegister and AllowWeakPassword are true | https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json | read 2026-12-25

## 2. Known problems
- Demo deployment page shows a different default password than the README | https://ollama.aiursoft.com/Home/SelfHost | read 2026-12-25
- No releases or version numbers | https://github.com/AiursoftWeb/OllamaGateway | read 2026-12-25

## 3. Reasons for care
- Cloud backends receive prompts | https://github.com/AiursoftWeb/OllamaGateway | read 2026-12-25
- Licence file is MIT text plus appended principles | https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE | read 2026-12-25

## 4. Alternatives (and when each is better)
- LiteLLM for many providers; Plano for agent apps | /power-local-llm/litellm-review, /power-local-llm/plano-review

## 5. What our page adds
- Default-credential, registration and logging checks in one place, 9 languages
