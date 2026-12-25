# Graphify (read for /power-local-llm/graphify-review)

## 1. Not said up front
- graphify extract picks the backend by API key; Ollama is last in the order | https://github.com/Graphify-Labs/graphify#privacy | read 2026-12-25
- Queries are logged to a file in the cache folder; GRAPHIFY_QUERY_LOG_DISABLE=1 | same | read 2026-12-25

## 2. Known problems
- Official PyPI package is graphifyy; other graphify* packages are not affiliated | https://github.com/Graphify-Labs/graphify | read 2026-12-25

## 3. Reasons for care
- Documents, PDFs, images go to a model; Kimi backend sends to China | README privacy | read 2026-12-25
- Hosted service uses OpenAI and Anthropic; SOC 2 Type II in progress | https://graphify.com/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Repomix to pack code into one file; Cognee for agent memory graphs | promptquorum.com tiles

## 5. What our page adds
- The backend order, the query log and local setup in one place.
