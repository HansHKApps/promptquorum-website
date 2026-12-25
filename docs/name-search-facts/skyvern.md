# Skyvern (read for /power-local-llm/skyvern-review)

## 1. Not said up front
- With Ollama, OLLAMA_SUPPORTS_VISION defaults to false: no screenshots sent to the model | https://www.skyvern.com/docs/self-hosted/llm-configuration | read 2026-12-25
- pip package has no web UI | https://github.com/Skyvern-AI/skyvern | read 2026-12-25
## 2. Known problems
- Anti-bot measures only in the managed cloud | README License section | read 2026-12-25
## 3. Reasons for care
- Telemetry on by default (SKYVERN_TELEMETRY=false) | README | read 2026-12-25
- Compose file publishes 8000 and 8080 without localhost binding | https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml | read 2026-12-25
- Cloud terms: third-party LLM processing, recordings, anonymized data for model training | https://www.skyvern.com/terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- Browser Use (code it yourself), Nanobrowser (extension), BrowserOS (whole browser) | our reviews | 2026-12-25
## 5. What our page adds
- States the vision default, telemetry, port exposure and cloud-only features.
