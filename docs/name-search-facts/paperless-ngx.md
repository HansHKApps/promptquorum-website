# Paperless-ngx (read for /power-local-llm/paperless-ngx-review)

## 1. Not said up front
- Documents are stored in clear text without encryption; README says never run it on an untrusted host | https://github.com/paperless-ngx/paperless-ngx#important-note | read 2026-12-25
- Document and thumbnail encryption is no longer supported in v3 | https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md | read 2026-12-25
- Docker is required for the recommended install; macOS also needs GNU sed and wget | https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/setup.md | read 2026-12-25
## 2. Known problems
- Published security advisories with patched versions, e.g. 2026-10-16 cross-user disclosure in AI classification (patched 3.3.2) | https://github.com/paperless-ngx/paperless-ngx/security/advisories | read 2026-12-25
- Upgrade to v3 only from 2.20.15; PAPERLESS_SECRET_KEY now required | docs/migration-v3.md | read 2026-12-25
## 3. Reasons for care
- With AI on, document content and metadata go to the configured backend | https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md | read 2026-12-25
- Remote OCR (Azure AI) is opt-in | docs/configuration.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Docspell: trained classifier without an LLM. Paperwise: cited Q&A. Stirling PDF: editing/converting PDFs (overlap only in OCR) | our reviews | 2026-12-25
## 5. What our page adds
- The encryption limit up front, what the AI features send, upgrade requirements.
