# RapidOCR (read for /power-local-llm/rapidocr-review)

## 1. Not said up front
- The 3.10.1 wheel bundles PP-OCRv6 small detection and recognition plus one orientation classifier; other models and the fonts for vis() are fetched from modelscope.cn | https://pypi.org/project/rapidocr/3.10.1/, https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml | read 2026-12-25
- vis() downloads a font on first run | https://rapidai.github.io/RapidOCRDocs/main/quickstart/ | read 2026-12-25

## 2. Known problems
- README describes the full documentation as Chinese; an English quick start exists | https://github.com/RapidAI/RapidOCR, https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/ | read 2026-12-25
- Right-to-left text needs the extra rtl | https://pypi.org/project/rapidocr/3.10.1/ (METADATA) | read 2026-12-25

## 3. Reasons for care
- Upstream model weights belong to Baidu / PaddleOCR rights holders, Apache-2.0; dictionaries and fonts are outside that notice | https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- OCRmyPDF: searchable PDFs from scans | /power-local-llm/ocrmypdf-review
- Docling / Marker / MinerU: whole documents with structure | /power-local-llm/docling-review, /power-local-llm/marker-review, /power-local-llm/mineru-review

## 5. What our page adds
- What works offline straight after installing and what is downloaded later; no testing.
