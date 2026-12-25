# Kronk (read for /power-local-llm/kronk-review)

## 1. Not said up front
- Default authorization mode is open: anyone who can reach the API can run inference and manage the server | https://github.com/ardanlabs/kronk/blob/main/.manual/chapter-12-security-authentication.md | read 2026-12-25
- Embedded MCP on localhost:9000 has no bearer authentication and stays public in full-protected unless KRONK_MCP_AUTH_ENABLED=true | https://github.com/ardanlabs/kronk/blob/main/.manual/chapter-08-model-server.md | read 2026-12-25
- Default bind is 127.0.0.1:11435; SECURITY.md still says 0.0.0.0 | https://github.com/ardanlabs/kronk/blob/main/SECURITY.md | read 2026-12-25

## 2. Known problems
- One open issue (llama.cpp API tracking); Windows service workflow marked unverified in the manual | https://github.com/ardanlabs/kronk/issues/1309 | read 2026-12-25

## 3. Reasons for care
- Plain HTTP; use a TLS reverse proxy before network access | https://github.com/ardanlabs/kronk/blob/main/.manual/chapter-08-model-server.md | read 2026-12-25
- Native libraries and models are downloaded on first run | https://github.com/ardanlabs/kronk/blob/main/.manual/chapter-02-installation.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Ollama (simplest install), llama-swap (swap existing servers), RamaLama (containers) | existing PromptQuorum pages

## 5. What our page adds
- Token-off default and the separate MCP switch on the first screen, plus the bind-address discrepancy.
