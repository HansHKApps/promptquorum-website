# llama-swap (read for /power-local-llm/llama-swap-review)

## 1. Not said up front
- Default listen address is :8080 (all interfaces) | https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go | read 2026-12-25
- apiKeys defaults to empty; authorization is then not checked | https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml | read 2026-12-25
- captureBuffer keeps request/response captures, default 5 MB, 0 disables | same file | read 2026-12-25

## 2. Known problems
- Open user report: a client gave up while a slow model was loading | https://github.com/mostlygeek/llama-swap/issues/726 | read 2026-12-25

## 3. Reasons for care
- Default container images run as root; non-root tags exist | docs/kb/guides/operations/container-security.md in the repo | read 2026-12-25
- WinGet and MacPorts packages are community-maintained | README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Olla (failover across running servers), LiteLLM (many providers), Ollama (own model library), RamaLama (containers) | the tools' PromptQuorum reviews

## 5. What our page adds
- The open-by-default settings, stated up front, and a comparison with four neighbouring tools.
