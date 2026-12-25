# Lexicon (read for /power-local-llm/lexicon-review)

Original source: https://lexicon-writer.pages.dev

## 1. Not said up front
- The Chrome/Firefox extension needs desktop 0.11.0-beta.1 or later and does not work with stable v0.10.3 | https://lexicon-writer.pages.dev | read 2026-12-25
- Windows x86 and ARM64 builds lack the native GGUF engine | https://lexicon-writer.pages.dev | read 2026-12-25
## 2. Known problems
- Open issue: adjacent errors can merge into one destructive suggestion (2026-12-24) | https://github.com/AashishH15/Lexicon/issues/73 | read 2026-12-25
- Open issue: first proofread can hang | https://github.com/AashishH15/Lexicon/issues/81 | read 2026-12-25
## 3. Reasons for care
- README: Windows build unsigned, macOS build not notarized | https://github.com/AashishH15/Lexicon#readme | read 2026-12-25
- README: start with the OS is enabled by default | https://github.com/AashishH15/Lexicon#readme | read 2026-12-25
- Privacy and terms (2026-09-08) describe the loopback API as unauthenticated; beta.8 release notes add a bearer token | https://lexicon-writer.pages.dev/privacy | read 2026-12-25
- AI Deep Proofread is not thoroughly tested outside English; Japanese is in the grammar language list, Korean is not | https://github.com/AashishH15/Lexicon/blob/master/frontend/src/languages.js | read 2026-12-25
## 4. Alternatives (and when each is better)
- Cotabby (inline completion on Mac)
- GPTLocalhost (writing help inside Word)
- Kerlig (Mac writing assistant with cloud or local models)
## 5. What our page adds
- Extension-versus-stable version requirement, platform gaps and signing status in one place
## Freshness
- Stable v0.10.3 (2026-08-08), beta v0.11.0-beta.8 (2026-12-13) | https://github.com/AashishH15/Lexicon/releases | read 2026-12-25
- Newest commit 2026-12-25 | https://github.com/AashishH15/Lexicon/commits/master | read 2026-12-25
