# Torrix (read for /power-local-llm/torrix-review)

## 1. Not said up front
- Authorization policies, single-use approvals and the governed MCP gateway are Pro/Enterprise only; no amounts published for them | https://github.com/TorrixAI/torrix/blob/main/docs/editions-and-licensing.md , https://torrix.ai/pricing/ | read 2026-12-25
- Community allows up to 5 user accounts | https://github.com/TorrixAI/torrix/blob/main/docs/editions-and-licensing.md | read 2026-12-25
- Proxy refuses private network addresses (e.g. Ollama) until TORRIX_LOCAL_HOST is set | https://github.com/TorrixAI/torrix/blob/main/docs/configuration.md | read 2026-12-25

## 2. Known problems
- Public repository created 2026-10-10 (young project) | https://github.com/TorrixAI/torrix (GitHub API) | read 2026-12-25
- We searched no third-party issue reports; this is not a statement that there are none.

## 3. Reasons for care
- Anonymous daily telemetry ping on by default, off with TORRIX_TELEMETRY=false (off in the Compose file); daily price list download, off with TORRIX_PRICING_SYNC=false | https://github.com/TorrixAI/torrix/blob/main/docs/privacy-and-security.md | read 2026-12-25
- New instances mask only credential shapes; personal-data masking must be selected | same | read 2026-12-25
- License FSL-1.1-ALv2: no competing commercial use; Apache 2.0 after two years | https://github.com/TorrixAI/torrix/blob/main/LICENSE | read 2026-12-25

## 4. Alternatives (and when each is better)
- Langfuse (tracing, evals, prompt management), LiteLLM (multi-provider gateway), Agenta (agent workspace) | existing PromptQuorum reviews

## 5. What our page adds
- Free versus paid boundary, outbound connections and the Ollama setting in one place.
