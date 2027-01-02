# Agency Orchestrator (read for /power-local-llm/agency-orchestrator-review)

## 1. Not said up front
- Maker: weak local models (llama3 8B level) can do worse than a single call; prefer 70B+ for local Ollama | README | read 2027-01-02
## 2. Known problems
- Windows releases unsigned (SignPath application pending) | docs/CODE_SIGNING_POLICY.md | read 2027-01-02
- macOS build configuration sets no signing identity | desktop/package.json | read 2027-01-02
## 3. Reasons for care
- Startup requests: GitHub update check, provider/sponsor manifest, Google Fonts; some credential files are plaintext | docs/PRIVACY.md | read 2027-01-02
- Relay-switching writes the global Claude Code config (backup first); Docker image has no login | README | read 2027-01-02
- README and provider list carry sponsored API services | README | read 2027-01-02
## 4. Alternatives (and when each is better)
- CrewAI (code framework), n8n (integrations), Paperclip (agent company server) | our tiles | read 2027-01-02
## 5. What our page adds
- Model advice, startup requests and signing state in one place; no testing claimed.
