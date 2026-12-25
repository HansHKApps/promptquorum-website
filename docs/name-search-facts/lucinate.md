# lucinate (read for /power-local-llm/lucinate-review)

## 1. Not said up front
- lucinate ships no model; it connects to a gateway or endpoint you already run (OpenClaw, Hermes Agent, or any OpenAI-compatible server such as Ollama, vLLM, LM Studio, llamafile) | https://lucinate.ai/install and https://github.com/lucinate-ai/lucinate#readme | read 2026-12-25
- Several features exist only on some backends: /think, token and cost stats and the cron browser are marked OpenClaw only; rooms are Hermes only | https://github.com/lucinate-ai/lucinate#commands | read 2026-12-25
- It checks for updates once a day by fetching a small manifest from lucinate.ai (on by default; setting or LUCINATE_DISABLE_UPDATE_CHECK=1 turns it off); the README says there is no telemetry | https://github.com/lucinate-ai/lucinate#settings | read 2026-12-25
- Install is by Homebrew, a curl or PowerShell script piped to the shell, go install or source; the Releases page ships archives (tar.gz, zip), not installers | https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0 | read 2026-12-25
## 2. Known problems
- Local Ollama setups with reasoning models can return empty content on the non-streaming path, which is why /compact streams (project note) | https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md | read 2026-12-25
- /think does nothing on OpenAI-compatible backends; wiring it is a known gap (issue 80) | https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md | read 2026-12-25
## 3. Reasons for care
- The ! prefix runs shell commands on your machine from the chat; !! runs them on the gateway host | https://github.com/lucinate-ai/lucinate#shell-commands | read 2026-12-25
- Pairing stores a device identity key and token under ~/.lucinate/identity | https://github.com/lucinate-ai/lucinate#built-on | read 2026-12-25
- The privacy page on lucinate.ai is written for iPhone, iPad and Mac apps (last updated 27 June 2026); we found no iOS or Mac app listing and the page names no company or country | https://lucinate.ai/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- aichat, apfel, fabric: other terminal clients (our own tile data)
## 5. What our page adds
- Which features need which backend, and what you must run first
