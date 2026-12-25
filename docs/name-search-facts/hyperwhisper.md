# HyperWhisper (read for /power-local-llm/hyperwhisper-review)

## 1. Not said up front
- Cloud credits: US$1 per 1,000, non-refundable 6% processing fee, credits expire after 12 months, top-ups from $5 | https://www.hyperwhisper.com/en/legal/terms-of-service and /en/credits | read 2026-12-26
- Local Gemma cleanup needs Apple silicon on Mac; Linux v1 supports only Ubuntu 22.04+/Debian 12+ on amd64; auto-paste on Linux needs the hyperwhisper-input group | https://www.hyperwhisper.com/docs/system-requirements | read 2026-12-26
- Open source since 2026-06-30 under Apache-2.0; the old Pro license is no longer sold | https://www.hyperwhisper.com/docs/going-open-source | read 2026-12-26
## 2. Known problems
- Terms of Service (updated 2026-10-06) still grant a personal, limited, revocable license and forbid reverse engineering while the site and repo state Apache-2.0 (we found no explanation) | https://www.hyperwhisper.com/en/legal/terms-of-service | read 2026-12-26
- Linux latest release 1.15.0 dated 2026-10-22, older than macOS/Windows | https://github.com/ray-amjad/hyperwhisper-app/releases | read 2026-12-26
## 3. Reasons for care
- Crash and performance diagnostics go to Sentry by default (switch in Settings) | https://www.hyperwhisper.com/en/legal/privacy-policy | read 2026-12-26
- With BYOK or HyperWhisper Cloud, audio goes to a speech provider; a Google Chirp route briefly stores audio in a bucket | https://www.hyperwhisper.com/docs/data-privacy and privacy policy | read 2026-12-26
- Home page marketing claims (5x, 99%, sub-700ms) are unverified | https://www.hyperwhisper.com/en | read 2026-12-26
## 4. Alternatives (and when each is better)
- Superwhisper (closed source, mobile apps), Whispering (AGPL), Spokenly (mobile too), MacWhisper (Apple devices, files)
## 5. What our page adds
- Credit costs, privacy paths and the license-wording mismatch in one place
