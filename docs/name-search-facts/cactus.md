# Cactus (read for /power-local-llm/cactus-review)

## 1. Not said up front
- Speech (Whistle) covers en de fr es it nl pl only | https://github.com/cactus-compute/cactus/blob/main/llms.txt | read 2026-12-25
- Mirage text reader reads Latin script only | https://github.com/cactus-compute/cactus/blob/main/llms.txt | read 2026-12-25
- Needle 3 "trade[s] general chat capacity" for tool calls | https://cactuscompute.com/needle | read 2026-12-25
## 2. Known problems
- Earlier general inference SDK moved to the cactus-engine package; Needle 2 on a legacy branch | https://github.com/cactus-compute/cactus | read 2026-12-25
- Issue tracker not reviewed.
## 3. Reasons for care
- Anonymous usage counts on by default; CACTUS_TELEMETRY=0 or DO_NOT_TRACK=1 | https://cactuscompute.com/blog/needle-python-docs | read 2026-12-25
- Hosted platform: uploaded datasets may be used to train the company's models; objection possible | https://cactuscompute.com/terms and /privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- llama.cpp (general LLMs, GGUF) | /power-local-llm/llama-cpp-explained
- Llamatik (ready offline chat app) | /power-local-llm/llamatik-review
- Shimmy (local API server for larger models) | /power-local-llm/shimmy-review
## 5. What our page adds
- Limits, telemetry default and cloud training terms in one place, in nine languages.
