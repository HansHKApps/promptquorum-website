# Ratica (read for /power-local-llm/ratica-review)

## 1. Not said up front
- Scanned PDFs (pages that are images) are not translated yet; OCR is on the v2 roadmap | https://github.com/kaanncavdar/ratica#known-limitations | read 2026-12-25
- First start downloads the translation engine and the AI model, about 5 to 6 GB, once; installers contain the app only | https://github.com/kaanncavdar/ratica#install | read 2026-12-25
- Without a GPU translation works but takes many hours; a 200-page book takes about 30 to 45 minutes on an entry-level 6 GB gaming GPU (the project's figure) | https://ratica.kaancavdar.com/ | read 2026-12-25
- The Mac build is Apple Silicon only (M1 or newer) | https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4 | read 2026-12-25
- Text inside images, sideways pages and the parts of formulas that are sentences stay in the original language | https://github.com/kaanncavdar/ratica#known-limitations | read 2026-12-25
## 2. Known problems
- Status is beta ("expect rough edges") | https://github.com/kaanncavdar/ratica#readme | read 2026-12-25
- The Windows installer is not code-signed, so SmartScreen may show "Windows protected your PC"; the macOS app is signed and notarized | https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4 | read 2026-12-25
- AMD and Intel GPUs "should work" through Vulkan but are untested | https://github.com/kaanncavdar/ratica#requirements | read 2026-12-25
- If a translation does not fit its place at a readable size, that text keeps the original | https://github.com/kaanncavdar/ratica#known-limitations | read 2026-12-25
## 3. Reasons for care
- Licence is AGPL-3.0 | https://github.com/kaanncavdar/ratica/blob/main/LICENSE | read 2026-12-25
- The app goes online only to download the engine and model; the README says it never uploads files or text (maker statement, not audited by us) | https://github.com/kaanncavdar/ratica#privacy | read 2026-12-25
- No privacy-policy page, no imprint and no company or country is stated on the site or in the repository | https://ratica.kaancavdar.com/ | read 2026-12-25
- Translation quality is not benchmarked on our side; the project says it compared several open models and publishes its benchmark scripts in bench/ | https://github.com/kaanncavdar/ratica#the-ai-model | read 2026-12-25
## 4. Alternatives (and when each is better)
- PDFMathTranslate: scientific PDFs with formulas, default service is a cloud one | /power-local-llm/pdfmathtranslate-review (our own tile data)
- Translate Books with LLMs: EPUB, TXT and SRT books through Ollama or cloud models | /power-local-llm/translate-books-with-llms-review (our own tile data)
- Argos Translate: offline translation library and command line for text, not page layout | /power-local-llm/argos-translate-review (our own tile data)
## 5. What our page adds
- One place for the limits (no scans, 5 to 6 GB first download, hardware table, unsigned Windows installer) and where each comes from
