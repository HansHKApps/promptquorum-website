# DeerFlow (read for /power-local-llm/deerflow-review)

## 1. Not said up front
- Runtime tool approval is disabled by default; tool calls can execute without human review. | https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md | read 2026-12-25
- Local evaluation starts at 4 vCPU, 8 GB RAM, 20 GB free SSD; a local model is sized separately. | https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md | read 2026-12-25

## 2. Known problems
- Nothing collected from the issue tracker in this run.

## 3. Reasons for care
- Designed for a local trusted environment; Gateway admin equals code execution on the host. | https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md | read 2026-12-25
- The example configuration enables DuckDuckGo web search. | https://github.com/bytedance/deer-flow/blob/main/config.example.yaml | read 2026-12-25
- No privacy policy or imprint on deerflow.tech (/privacy and /terms returned 404). | https://deerflow.tech | read 2026-12-25

## 4. Alternatives (and when each is better)
- Agent Zero, Local Deep Research (cited research), OpenHands (software tasks). | PromptQuorum reviews and tiles | read 2026-12-25

## 5. What our page adds
- Approval default, sizing, local model support and data flow in one place, in 9 languages.
