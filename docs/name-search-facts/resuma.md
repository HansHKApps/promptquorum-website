# Resuma (read for /power-local-llm/resuma-review)

## 1. Not said up front
- Resume and settings files encrypted with AES-256-GCM; recovery key; fallback key file is much weaker without a credential manager | https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md | read 2027-01-02
- Local AI needs 8 GB RAM minimum and a model download of about 805 MB to 9 GB | https://resuma.download/ | read 2027-01-02
## 2. Known problems
- Windows on ARM, Intel Mac and Linux ARM builds marked beta, not tried on real hardware | https://resuma.download/ | read 2027-01-02
- Website download buttons still pointed to 1.1.3 while GitHub had 1.1.4 | https://resuma.download/ , https://github.com/nikolchaa/resuma/releases | read 2027-01-02
- No signing certificate configured in the release workflow | https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml | read 2027-01-02
## 3. Reasons for care
- With a cloud provider, resume text and job description are sent to it; PDF/TXT exports are unencrypted | PRIVACY.md | read 2027-01-02
- We found no cover-letter function and no PDF/Word import (README, website, interface strings at v1.1.4) | https://github.com/nikolchaa/resuma | read 2027-01-02
- Fonts are stated for Latin and Cyrillic text only | https://github.com/nikolchaa/resuma | read 2027-01-02
## 4. Alternatives (and when each is better)
- Reactive Resume (cover letters, online or self-hosted); Resume Matcher (tailoring with fact checks, Docker) | our reviews | read 2027-01-02
## 5. What our page adds
- Encryption limits, beta platforms, missing import and cover letters in one place; no testing claimed.
