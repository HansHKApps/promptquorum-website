# ORBIT (read for /power-local-llm/orbit-review)

Note: schmitech.ca and schmitech.ai were NOT fetched beyond robots.txt, which disallows ClaudeBot, anthropic-ai and Claude-Web (read 2026-12-25). Sources are the GitHub repository only.

## 1. Not said up front
- It is a server, not a desktop app: quick start is a Docker image that bundles the ORBIT server, OrbitChat web UI and Ollama; the first start downloads the models. | https://github.com/schmitech/orbit#quick-start | read 2026-12-25
- Non-Docker path: release tarball, Python 3.12+, and a separately installed Ollama (`ollama pull gemma4:e2b`, `ollama pull nomic-embed-text`). | README and docs/tutorial/before-you-start.md | read 2026-12-25
- The default Ollama preset resolves to gemma4:e2b. | README | read 2026-12-25
- Five Docker flavors: Ollama (local, no key), OpenAI, Gemini, OpenRouter, Cohere; a cloud flavor sends requests to that provider. | https://github.com/schmitech/orbit/blob/main/docker/README.md | read 2026-12-25
- Release v2.3.8 published 2026-12-25; the project has no paid tier according to its README. | https://github.com/schmitech/orbit/releases/tag/v2.3.8 | read 2026-12-25

## 2. Known problems
- On Apple Silicon the Ollama image may run as linux/amd64 under emulation and file indexing may time out; the Docker guide describes running Ollama natively and editing embeddings.yaml. | docker/README.md | read 2026-12-25
- Passing a key as `-e sk-...` makes the container exit; use the variable name. | README | read 2026-12-25

## 3. Reasons for care
- Tarball install: default admin login `admin` / `ChangeMe!2026`, overridable with ORBIT_DEFAULT_ADMIN_PASSWORD; the Docker image instead prints a one-time generated admin password in the container log. | docs/tutorial/before-you-start.md and README | read 2026-12-25
- Quick-start examples use the API key `default-key`. | README | read 2026-12-25
- It connects to databases, files and APIs and offers MCP tools; scope access carefully. Maker lists SSO, roles, PII detection, moderation, quotas, audit logs; not tested by PromptQuorum. | README | read 2026-12-25
- Licence Apache-2.0. | README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Agentgateway (/power-local-llm/agentgateway-review), LiteLLM (/power-local-llm/litellm-review), AnythingLLM (/power-local-llm/anythingllm-review), PrivateGPT (/power-local-llm/privategpt-review). Existing reviews; not tested against ORBIT.

## 5. What our page adds
- A source-only check of the install path, the default credentials and the local-versus-cloud Docker flavors. No hands-on test.
