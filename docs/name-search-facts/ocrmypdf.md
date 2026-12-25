# OCRmyPDF (read for /power-local-llm/ocrmypdf-review)

## 1. Not said up front
- Docs: use only on PDFs you trust; not designed to protect against malware | https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html | read 2026-12-25
- No handwriting recognition (Tesseract limit) | https://ocrmypdf.readthedocs.io/en/latest/introduction.html | read 2026-12-25

## 2. Known problems
- Active content (JavaScript, forms, attachments) is not removed from output | https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html | read 2026-12-25
- The example web service in examples/ has no authentication | https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html | read 2026-12-25
- v17.16.0 adds an estimated OCR accuracy report and names doubtful pages | https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.0 | read 2026-12-25

## 3. Reasons for care
- Signed PDFs are not modified unless --invalidate-digital-signatures is used | https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html | read 2026-12-25
- MPL-2.0 licence | https://github.com/ocrmypdf/OCRmyPDF/blob/main/LICENSE | read 2026-12-25
- No privacy-policy page found; traffic not inspected

## 4. Alternatives (and when each is better)
- Docling: structured output | /power-local-llm/docling-review | read 2026-12-25
- MinerU: PDF to Markdown/JSON | /power-local-llm/mineru-review | read 2026-12-25
- Unstructured: elements for RAG | /power-local-llm/unstructured-review | read 2026-12-25
- Stirling PDF: web toolkit with OCR | /power-local-llm/stirling-pdf-review | read 2026-12-25

## 5. What our page adds
- Trusted-PDF warning, limits and isolation option in one place

