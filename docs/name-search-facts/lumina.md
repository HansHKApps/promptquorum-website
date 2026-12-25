# Lumina (read for /power-local-llm/lumina-review)

## 1. Not said up front
- Translation provider default is Gemini (cloud) in the v0.8.0 source; a key is needed; local only via Custom OpenAI-compatible server (Ollama, LM Studio, vLLM) | https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts and https://lumina.navierr.dev/docs/guides/translation/providers | read 2026-12-25
- Models are not bundled; download in Settings | https://lumina.navierr.dev/downloads/ | read 2026-12-25
- Local generative fill: about 5 GB, at least 4 GB VRAM and 8 GB RAM | https://lumina.navierr.dev/docs/guides/models/choosing-models | read 2026-12-25

## 2. Known problems
- No macOS build, no published timeline | https://lumina.navierr.dev/docs/faq/install | read 2026-12-25
- Closed issues: start failure with CUDA libraries in non-standard locations; CUDA runtime download failure | https://github.com/lumina-tl/lumina/issues | read 2026-12-25

## 3. Reasons for care
- Cloud Generative Fill sends the selected image area and prompt to Cloudflare | https://lumina.navierr.dev/privacy/ | read 2026-12-25
- rfdetr_seg training data imposes academic, non-commercial research restrictions | https://lumina.navierr.dev/docs/guides/models/choosing-models | read 2026-12-25
- Discord Activity setting is off unless switched on (v0.8.0 source); the privacy page does not mention it | https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/settings/general.ts | read 2026-12-25

## 4. Alternatives (and when each is better)
- TranslateBooksWithLLMs (text books, EPUB/SRT, not comics) | /power-local-llm/translate-books-with-llms-review
- GameStringer (games) | /power-local-llm/gamestringer-review
- Linguist (web pages in the browser) | /power-local-llm/linguister-review

## 5. What our page adds
- What stays local and what does not, default provider, model licence limit, build choice. Not installed or tested by PromptQuorum.
