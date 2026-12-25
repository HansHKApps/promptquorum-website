# Kraken (read for /power-local-llm/kraken-review)

## 1. Not said up front
- Installation guide names Linux and macOS only, Python 3.10-3.13 | https://kraken.re/main/getting_started.html | read 2026-12-25
- A recognition model is downloaded separately with kraken get | same | read 2026-12-25
## 2. Known problems
- 7.3: PP-OCR padding change; earlier models may need 1-2 epochs of fine-tuning | https://github.com/mittagessen/kraken/releases/tag/7.3 | read 2026-12-25
## 3. Reasons for care
- Developer-reported error rates vary widely by language; no Japanese, Korean or Chinese in the 7.1 table | https://github.com/mittagessen/kraken/releases/tag/7.1 | read 2026-12-25
- Code is Apache-2.0; model licences are per model | https://github.com/mittagessen/kraken | read 2026-12-25
## 4. Alternatives (and when each is better)
- OCRmyPDF, PaddleOCR, Marker, Docling (see their reviews)
## 5. What our page adds
- System and model requirements and per-language accuracy caveat on the first screen
