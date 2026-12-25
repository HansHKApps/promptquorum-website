# vLLM Semantic Router (read for /power-local-llm/vllm-semantic-router-review)

## 1. Not said up front
- Documented minimal config binds the listener to 0.0.0.0; listener api_keys default none | https://vllm-sr.ai/docs/installation/configuration/ | read 2026-12-25
- Ollama guide has you set OLLAMA_HOST=0.0.0.0; Ollama has no authentication | https://vllm-sr.ai/docs/installation/ollama/ | read 2026-12-25
- About 12 GiB memory for the router on CPU, about 5 GB images plus 1-1.5 GB per built-in model | https://vllm-sr.ai/docs/installation/ | read 2026-12-25
## 2. Known problems
- High-severity advisory: Istio config through 0.4.0 let a client header bypass the router | https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j | read 2026-12-25
## 3. Reasons for care
- No GPU for containers on macOS; about 2 s per routing decision on CPU with recipe models | https://vllm-sr.ai/docs/installation/quickstart/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM (many provider APIs), LLM Router (small gateway), Olla (load balancing) | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Listener and Ollama exposure check before installing, in 9 languages.
