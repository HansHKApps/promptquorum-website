# PDFMathTranslate-next (read for /power-local-llm/pdfmathtranslate-next-review)

## 1. Not said up front
- Default engine is SiliconFlowFree, which posts text to api1/api2.pdf2zh-next.com/chatproxy | https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py | read 2026-12-25
- Default output mode is watermarked | https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py | read 2026-12-25
## 2. Known problems
- Maintainers give no usage help | https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme | read 2026-12-25
- A docs line still names Google as default; the service page lists Google as deprecated | docs/en/advanced | read 2026-12-25
## 3. Reasons for care
- No privacy policy found for the free service on the pages read | https://pdf2zh-next.com | read 2026-12-25
- Settings saved under ~/.config/pdf2zh | docs/en/advanced/advanced.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- PDFMathTranslate (original), TranslateBooksWithLLMs, Immersive Translate, LibreTranslate
## 5. What our page adds
- Where the default setting sends text and how to switch to Ollama, from the source code
