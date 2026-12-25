# Paca (read for /power-local-llm/paca-review)

## 1. Not said up front
- Eight security advisories published 2026-12-23, fixed in 0.24.0 | https://github.com/Paca-AI/paca/security/advisories | read 2026-12-25
## 2. Known problems
- Local Ollama left out of the model picker | https://github.com/Paca-AI/paca/blob/v0.24.0/services/agent-runner/internal/executor/provider.go | read 2026-12-25
- README names both OpenHands and Goose | https://github.com/Paca-AI/paca | read 2026-12-25
## 3. Reasons for care
- Empty ENCRYPTION_KEY stores secrets in plain text | https://github.com/Paca-AI/paca/blob/v0.24.0/deploy/README.md | read 2026-12-25
- No privacy policy found on the website | https://paca-ai.org | read 2026-12-25
## 4. Alternatives (and when each is better)
- Multica, OpenHands, Goose | /power-local-llm/multica-review | read 2026-12-25
## 5. What our page adds
- Fixed-version advice plus the local-model facts
