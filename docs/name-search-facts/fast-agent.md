# fast-agent (read for /power-local-llm/fast-agent-review)

## 1. Not said up front
- `fast-agent local` finds a running llama.cpp server and connects without config file or model name | https://fast-agent.ai/models/providers/llamacpp/ | read 2027-01-02
- Ollama-style servers go through the `generic` provider | https://github.com/evalstate/fast-agent/blob/main/docs/docs/models/providers/additional.md | read 2027-01-02
- Requires Python 3.12+ and uv; the package is named fast-agent-mcp | https://github.com/evalstate/fast-agent | read 2027-01-02
- `-x` starts a session with shell access | https://github.com/evalstate/fast-agent | read 2027-01-02
## 2. Known problems
- We found no maker statement of a minimum model size | https://fast-agent.ai/models/providers/llamacpp/ | read 2027-01-02
## 3. Reasons for care
- Shell access and third-party MCP servers, plugins and skills act on your machine | https://github.com/evalstate/fast-agent | read 2027-01-02
- Hosted models receive the prompts sent to them | https://fast-agent.ai/models/llm_providers/ | read 2027-01-02
## 4. Alternatives (and when each is better)
- Pydantic AI (typed Python library), Open Multi-Agent (TypeScript teams), Pi (extensible terminal agent)
## 5. What our page adds
- The one-command llama.cpp route and the Ollama route side by side
