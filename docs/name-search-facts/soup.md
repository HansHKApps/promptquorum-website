# Soup (read for /power-local-llm/soup-review)

## 1. Not said up front
- soup serve chat, messages, models, health and metrics routes take no token on any bind; plain HTTP | https://github.com/MakazhanAlpamys/Soup/blob/main/docs/serving-and-export.md | read 2026-12-25

## 2. Known problems
- v0.78.0 refuses some previously accepted input and changes some numbers | https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.0 | read 2026-12-25

## 3. Reasons for care
- Layer streaming is BETA, opt-in, single process | https://github.com/MakazhanAlpamys/Soup/blob/main/docs/performance-and-quantization.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Unsloth, LLaMA Factory (web UI), Axolotl | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- The unauthenticated routes, upgrade cautions and hardware needs in one place.
