# llamactl (read for /power-local-llm/llamactl-review)

Publisher: lordmathis (individual GitHub account, owner type User) | https://github.com/lordmathis/llamactl | read 2026-12-25

## 1. Not said up front
- The program does not include an engine: a backend (llama-server, MLX-LM or vLLM) must be installed, or run through Docker | https://github.com/lordmathis/llamactl/blob/main/docs/installation.md | read 2026-12-25
- Default host is 0.0.0.0 and allowed CORS origins are * | https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md | read 2026-12-25
- Release files: windows-amd64.zip, linux-amd64 and linux-arm64 tar.gz, macos-arm64 tar.gz; no Intel Mac file | https://github.com/lordmathis/llamactl/releases/tag/v0.23.1 | read 2026-12-25
- MLX backend: macOS with Apple Silicon only | installation.md | read 2026-12-25
## 2. Known problems
- One open issue (#63 Docker-out-of-Docker support) and two open dependency/feature pull requests | GitHub issues API | read 2026-12-25 (a count, not a quality verdict)
- Dockerfiles are configured for CUDA; other hardware needs base-image changes | installation.md | read 2026-12-25
## 3. Reasons for care
- Management access = host-administrator access (commands, arguments, environment variables, containers, custom backends, model downloads) | https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md | read 2026-12-25
- Auto-generated management key is printed to the terminal and changes on restart; stdout may be persisted in logs | https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md | read 2026-12-25
- Authentication required by default for management and inference endpoints | configuration.md | read 2026-12-25
- "telemetry": no match in the docs pages read (a search result, not proof of absence) | read 2026-12-25
## 4. Alternatives (and when each is better)
- llama-swap: proxy that swaps model servers on demand, YAML configured (see its tile/review) | /power-local-llm/llama-swap-review
- Ollama: own runtime and model library, no separate backend | /power-local-llm/ollama-review
- Lemonade: AMD-optimized local server | /power-local-llm/lemonade-review
## 5. What our page adds
- Platform limits, backend requirement and access facts in one place; neutral comparison with three alternatives. No testing.
