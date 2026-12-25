# ToshLLM (read for /power-local-llm/toshllm-review)

## 1. Not said up front
- Built only for Intel Macs with an AMD GPU that supports Metal: macOS 14+, 16 GB RAM minimum, 32 GB recommended for 35B-class MoE models; Apple Silicon is not named as a target | https://github.com/engeldlgado/toshllm#requirements | read 2026-12-25
- Beta: "solid for daily use" with rough edges; Dynamic MoE, video generation, disk cache listed as in testing/experimental | README | read 2026-12-25
- Agent tools can read, edit and run files and commands with per-step permission; MCP client | README | read 2026-12-25
- Community benchmark sharing submits signed data to the maker's site only after the user reviews and confirms | https://toshllm.com/contribute | read 2026-12-25
## 2. Known problems
- External clients (VS Code Copilot, Cline, Continue) send 15-19k-token prompts per request; slow on GPUs without Metal flash attention | README | read 2026-12-25
- Vision disables slot save/restore and cache reuse | README | read 2026-12-25
## 3. Reasons for care
- Speeds are the maker's own on one RX 6700 XT 12 GB (e.g. Qwen3-8B Q4_K_M about 61 t/s generation); not verified | README | read 2026-12-25
- Claim that stock engines produce corrupted output on AMD dGPUs is the maker's | README | read 2026-12-25
- No privacy policy, terms or impressum pages (toshllm.com/privacy, /terms, /imprint, /about all 404); individual maintainer; no company or country stated, so no HQ flag | https://toshllm.com | read 2026-12-25
## 4. Freshness
- Release v0.89.0 published 2026-12-08; last commit 2026-12-07 ("release: 0.89.0"); not stale | https://github.com/engeldlgado/toshllm/releases | read 2026-12-25
## 5. Facts
- GPL-3.0; native SwiftUI + patched llama.cpp (Metal, AMD flash-attention kernel); OpenAI-compatible API at 127.0.0.1:8080; signed and notarized since 0.86.5; no-AVX2 build for old Macs; free, donations optional | README, https://toshllm.com | read 2026-12-25
