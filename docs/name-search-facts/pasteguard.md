# PasteGuard (read for /power-local-llm/pasteguard-review)

## 1. Not said up front
- By default only user messages and tool results are scanned; system, developer and assistant text is skipped | https://pasteguard.com/docs/configuration/pii-detection | read 2026-12-25
- Other OpenAI endpoints (/models, /embeddings, /files) pass request bodies through unchanged | repository docs/api-reference (https://pasteguard.com/docs/api-reference/openai, configuration pages) | read 2026-12-25
- Client headers other than documented exclusions pass through unmasked | https://pasteguard.com/docs/configuration/providers | read 2026-12-25
- Extension source not yet published ("planned after the beta stabilizes") | https://pasteguard.com/docs/use-cases/chat | read 2026-12-25
## 2. Known problems
- Open issue 253 (report): IP addresses next to CJK text are not detected | https://github.com/sgasser/pasteguard/issues/253 | read 2026-12-25
- 0.9.3 image could crash the detector (fixed in later images) | https://pasteguard.com/docs/installation | read 2026-12-25
## 3. Reasons for care
- Server binds 0.0.0.0 by default; dashboard auth optional | https://pasteguard.com/docs/configuration/overview | read 2026-12-25
- Masked log preview kept 30 days by default | https://pasteguard.com/docs/configuration/logging | read 2026-12-25
- No compliance certification | https://pasteguard.com/docs/use-cases/regulated-teams (repository docs) | read 2026-12-25
- Extension privacy policy calls the server connection optional; chat docs say a local server is needed | https://pasteguard.com/browser-extension-privacy/ and https://pasteguard.com/docs/use-cases/chat | read 2026-12-25
## 4. Alternatives (and when each is better)
- llm-fw: when prompt-injection screening is wanted too (noncommercial licence) | /power-local-llm/llm-fw-review
- Omit Redact: when files, not API calls, need redaction | /power-local-llm/omit-redact-review
- OpenMed: healthcare-focused identifier detection | /power-local-llm/openmed-review
## 5. What our page adds
- Default scan scope, pass-through paths and network exposure in one place, in 9 languages.
