# Papyrus (read for /power-local-llm/papyrus-review)

## 1. Not said up front
- No OCR backend by default: without one, auto mode reads stored text only and an ocr request fails with 422 ocr_not_configured; OCR needs a Qwen VL model (vLLM, Ollama, OpenAI-compatible) or the Mistral OCR API (third party) | https://github.com/axelered/papyrus/blob/main/docs/ocr.mdx | read 2026-12-25
- Bounding boxes come back only from Mistral OCR; other backends return blocks without bbox | ocr.mdx | read 2026-12-25
- A PDF with one scanned page is read entirely with OCR; a Word file mixing typed and scanned pages is read as text and the scanned pages come back empty | ocr.mdx | read 2026-12-25
## 2. Known problems
- Chromium runs without its own sandbox by default (default Docker seccomp blocks user namespaces); fix = custom seccomp profile plus sandbox: true | https://github.com/axelered/papyrus/blob/main/docs/security.mdx | read 2026-12-25
- Static bearer API key only; no users or per-key permissions | security.mdx | read 2026-12-25
- Docs page read was labelled v0.4 while the newest release is v0.8.0; repository created Nov 2026 | docs2.axelered.com/papyrus, GitHub API | read 2026-12-25
## 3. Reasons for care
- Mistral OCR sends page images to the Mistral API; contracts must allow it | ocr.mdx
- Documents may hold personal data; review the security checklist before exposing the service | security.mdx
## 4. Alternatives (and when each is better)
- Docling (library with boxes and OCR), Marker (PDF to Markdown, hosted API option), Unstructured (library, paid cloud API) | our own reviews
## 5. What our page adds
- Where OCR comes from, what leaves the server, security defaults, docs-version gap; stated as not tested.
