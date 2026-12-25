# lilbee (read for /power-local-llm/lilbee-review)

originalSource: https://lilbee.sh/
EN title: lilbee Review: Every Release Is a Beta and Formats May Change

## 1. Not said up front
- Every PyPI release is a pre-release (pip needs --pre, uv needs --prerelease=allow); README says active beta, commands and on-disk formats can change between betas | https://github.com/tobocop2/lilbee | read 2026-12-25
- No default model: first run opens a catalog; self-check downloads about 720 MB of test models if none installed | README | read 2026-12-25
- Download sizes (without models): macOS 290 MB, Windows 304 MB, Linux 420 MB; CUDA 635 MB Windows / 1.22 GB Linux; ROCm 817 MB Linux | README | read 2026-12-25
## 2. Known problems
- Scanned PDFs and images need Tesseract or a vision model for OCR; built and maintained by one person; open issues listed | README | read 2026-12-25
## 3. Reasons for care
- Cloud only when an API key is set; then the question and answering snippets go to that provider | README | read 2026-12-25
- Daily GitHub check for a newer release; off when release_check_url is emptied | README | read 2026-12-25
- Install script is fetched and run in one step; MCP server exposes the index to any MCP agent | README | read 2026-12-25
- No separate privacy policy or impressum found; no HQ country named | lilbee.sh | read 2026-12-25
## 4. Alternatives (and when each is better)
- AnythingLLM (/power-local-llm/anythingllm-review), PrivateGPT (/power-local-llm/privategpt-review), Kotaemon (/power-local-llm/kotaemon-review) | read 2026-12-25
## 5. What our page adds
- Beta status, install options, sizes and data flow in one place
