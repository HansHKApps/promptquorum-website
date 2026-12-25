# Manifest LLM Gateway (read for /power-local-llm/manifest-llm-gateway-review)

## 1. Not said up front
- New agents (harnesses) record full request and response bodies by default, unredacted and untruncated | https://manifest.build/llm-gateway/docs/reference/telemetry | read 2026-12-25
- Self-hosted recordings are kept forever unless REQUEST_RECORDING_RETENTION_DAYS is set | https://github.com/mnfst/llm-gateway/blob/main/packages/backend/src/config/app.config.ts and packages/manifest/CHANGELOG.md | read 2026-12-25
- The privacy policy and the environment-variable docs state a 365-day default instead | https://manifest.build/privacy/ , https://manifest.build/llm-gateway/docs/reference/environment-variables | read 2026-12-25
- Self-hosted installs send a daily anonymous usage report until MANIFEST_TELEMETRY_DISABLED=1; a daily model-deprecation download has its own switch | https://github.com/mnfst/llm-gateway/blob/main/docker/DOCKER_README.md | read 2026-12-25
## 2. Known problems
- User report, open: hosted tools (web_search) silently dropped for OpenAI-compatible providers on the Responses API | https://github.com/mnfst/llm-gateway/issues/3218 | read 2026-12-25
## 3. Reasons for care
- Autofix sends failed requests including message content to Manifest; off by default self-hosted, on by default in cloud | https://manifest.build/terms/ (B7) | read 2026-12-25
- Subscription use is bound by provider terms; maker's blog says sharing breaks OpenAI terms and Anthropic narrowed subscriptions to first-party apps | https://manifest.build/blog/banned-from-chatgpt-subscriptions/ , https://manifest.build/terms/ (B4) | read 2026-12-25
- The plain docker run example publishes port 2099 without the 127.0.0.1 binding the compose file uses | DOCKER_README.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- LiteLLM (code library), New API (user and key management), Olla (own inference servers) | existing PromptQuorum reviews and tiles | read 2026-12-25
## 5. What our page adds
- Side-by-side of the two retention statements and the switches to set before first use; 9 languages.
