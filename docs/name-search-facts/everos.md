# EverOS (read for /power-local-llm/everos-review)

## 1. Not said up front
- Quickstart configures only an LLM; that setup uses keyword search. https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md | read 2026-12-25
- Default endpoints are hosted (OpenRouter, DeepInfra). https://github.com/EverMind-AI/EverOS | read 2026-12-25
- Since 1.8.0 a raw input log of memory-add requests is on by default, 30 days. https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0 | read 2026-12-25

## 2. Known problems
- Open user report 905 (SDK wrapper drops the user question when the last user message is blank). https://github.com/EverMind-AI/EverOS/issues/905 | read 2026-12-25
- Open user report 887 (weekdays in cron schedules one day late). https://github.com/EverMind-AI/EverOS/issues/887 | read 2026-12-25

## 3. Reasons for care
- No built-in authentication; binds to 127.0.0.1 by default. https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md | read 2026-12-25
- Benchmarks are maker-reported. https://github.com/EverMind-AI/EverOS#readme | read 2026-12-25

## 4. Alternatives
- Mem0, agentmemory, Basic Memory (our review pages) | read 2026-12-25

## 5. What our page adds
- Search modes, default providers and the raw input log in one place, in nine languages.
