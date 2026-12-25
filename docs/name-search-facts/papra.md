# Papra (read for /power-local-llm/papra-review)

## 1. Not said up front
- Document encryption is off by default; earlier documents stay unencrypted until migrated; lost key = lost access | https://docs.papra.app/guides/document-encryption | read 2026-12-25
- Registration open by default, first user is admin | https://docs.papra.app/self-hosting/configuration | read 2026-12-25
- AI features off by default; default upload limit 26214400 bytes | same | read 2026-12-25
## 2. Known problems
- User report: rotated scans give garbage OCR | https://github.com/papra-hq/papra/issues/1610 | read 2026-12-25
- User report: OCR of rendered PDF pages fails silently | https://github.com/papra-hq/papra/issues/1579 | read 2026-12-25
- User report: mobile app and self-signed certificate | https://github.com/papra-hq/papra/issues/1583 | read 2026-12-25
## 3. Reasons for care
- Fixes published only for the latest version; several advisories on older releases | https://docs.papra.app/changelog , https://github.com/papra-hq/papra/security/advisories | read 2026-12-25
- Hosted service uses PostHog and third-party providers | https://papra.app/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Docspell (classifier trained on own documents), Paperwise (cited answers) | own directory records | read 2026-12-25
## 5. What our page adds
- Off-by-default protections, open reports, plan prices and alternatives in one place
