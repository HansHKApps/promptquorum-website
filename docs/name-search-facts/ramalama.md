# RamaLama (read for /power-local-llm/ramalama-review)

## 1. Not said up front
- Model names without a publisher default to the Ollama transport, although the README says Ollama models are no longer compatible with llama.cpp | https://github.com/containers/ramalama/blob/v0.26.0/README.md | read 2026-12-25
- Without Podman or Docker the model runs directly on the host, outside a container | https://github.com/containers/ramalama/blob/v0.26.0/README.md | read 2026-12-25

## 2. Known problems
- macOS: maker states container GPU performance about 75-80% of native | https://github.com/containers/ramalama/blob/v0.26.0/docs/MACOS_INSTALL.md | read 2026-12-25
- Ollama transport announced for removal | README as above | read 2026-12-25

## 3. Reasons for care
- serve defaults to 127.0.0.1; no API key by default, key only supported by the llama.cpp runtime | https://github.com/containers/ramalama/blob/v0.26.0/docs/ramalama-serve.1.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Ollama: no container engine needed | /power-local-llm/ollama-review
- Docker Model Runner: if Docker is already the workflow | /power-local-llm/docker-model-runner-review
- llamafile: single executable | /power-local-llm/llamafile-explained

## 5. What our page adds
- Naming default, isolation conditions and network defaults in one place; no testing.
