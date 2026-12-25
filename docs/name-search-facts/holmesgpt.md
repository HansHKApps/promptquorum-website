# HolmesGPT (read for /power-local-llm/holmesgpt-review)

## 1. Not said up front
- Ollama support is experimental, limited tool calling; hosted model recommended first | https://holmesgpt.dev/latest/ai-providers/ollama/ | read 2026-12-25
- OpenAI-compatible endpoints require function calling | https://holmesgpt.dev/latest/ai-providers/openai-compatible/ | read 2026-12-25

## 2. Known problems
- macOS ignores the tool memory cap | https://github.com/HolmesGPT/holmesgpt/blob/master/docs/data-sources/tool-execution-safety.md | read 2026-12-25

## 3. Reasons for care
- Data read from systems goes to the chosen model; optional Kubernetes remediation toolset can change resources | https://github.com/HolmesGPT/holmesgpt#readme | read 2026-12-25

## 4. Alternatives (and when each is better)
- Goose, OpenCode for general or coding agents; LLMKube for serving models

## 5. What our page adds
- Local-model caveat on the first screen

