# Palace (read for /power-local-llm/palace-review)

## 1. Not said up front
- Intel Macs are not supported; Ubuntu 22.04 cannot run it even from source (glibc); Linux ARM64 has no release binary | https://github.com/AncientiCe/palace-rs | read 2026-12-25
- The server is proprietary; only the palace-rs engine is MIT | https://palacememory.com/terms | read 2026-12-25
- Team 149 EUR/month (10 seats), Growth 349 EUR (30), Enterprise from 8,000 EUR/year; founding offer 104 EUR for 12 months; 60-day trial | https://palacememory.com/pricing | read 2026-12-25
## 2. Known problems
- IT brief (describes server v0.6.0): OIDC only, no SAML; sign-ins not audited; releases checksummed but unsigned, no SBOM; /metrics unauthenticated | https://palacememory.com/it-evaluation | read 2026-12-25
- After license expiry the server stops serving memory tools after a default 14-day grace period | https://palacememory.com/it-evaluation | read 2026-12-25
## 3. Reasons for care
- `palace install` writes MCP config, rule files and hooks for supported clients; --dry-run and uninstall exist | https://github.com/AncientiCe/palace-rs | read 2026-12-25
- Mined text is stored verbatim; exclude secrets | https://github.com/AncientiCe/palace-rs | read 2026-12-25
- Recalled context goes to the agent's model provider | https://palacememory.com/security | read 2026-12-25
## 4. Alternatives (and when each is better)
- claude-mem (session notes written by a model), LongMemory (dashboard), Letta (agent framework), ReMynd (screen recall) | existing PromptQuorum reviews
## 5. What our page adds
- Machine compatibility up front, free-versus-paid split, settings changes the installer makes.
