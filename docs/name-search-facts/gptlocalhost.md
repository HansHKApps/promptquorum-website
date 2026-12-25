# GPTLocalhost (read for /power-local-llm/gptlocalhost-review)

## 1. Not said up front
- A lifetime licence is perpetual, but the support period is one year; after that no further updates, fixes or support | https://gptlocalhost.com/pricing/ | read 2026-12-25
- The installer creates a self-signed local certificate; on Mac it asks for the macOS password, on Windows it installs a certification authority | https://gptlocalhost.com/faq/ , https://gptlocalhost.com/installing-certificate-on-windows/ | read 2026-12-25
- It ships no model and no model server | https://gptlocalhost.com/pricing/ | read 2026-12-25
- Mac App Store version is 1.0.33 (2025-10-24); direct download is 1.1.10 | https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12 , https://gptlocalhost.com/changelog/ | read 2026-12-25

## 2. Known problems
- Changelog 1.0.56 (2026-11-03): fixed macOS blocking the add-in because of the certificate lifetime | https://gptlocalhost.com/changelog/ | read 2026-12-25
- Privacy policy and terms load by JavaScript; not readable in our text-only fetch | https://gptlocalhost.com/privacy-policy/ | read 2026-12-25

## 3. Reasons for care
- Cloud providers are optional and receive the text sent to them; optional Redaction Shield (1.1.6) | https://gptlocalhost.com/faq/ , /changelog/ | read 2026-12-25
- Home page: no account needed for local models; FAQ: "After login, it works offline" | https://gptlocalhost.com/ , /faq/ | read 2026-12-25
- Closed source; the GitHub repo holds release files and a one-line README | https://github.com/GPTLocalhost/gptlocalhost-app | read 2026-12-25

## 4. Alternatives (and when each is better)
- ThunderAI: email in Thunderbird. ONLYOFFICE Docs: own office server instead of Word. Linguist: browser translation.

## 5. What our page adds
- The update limit of the lifetime licence, the certificate step and the version gap on the Mac App Store, in one place and in nine languages.
