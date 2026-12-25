# eSearch (read for /power-local-llm/esearch-review)

## 1. Not said up front
- Defaults at 15.8.0 use automatic search ("auto"): a single recognised line opens a web search (20% or more Chinese characters) or web translator | https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts | read 2026-12-25
- Update check at start and third-party GitHub mirror enabled by default | https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts | read 2026-12-25
- A user request for an offline mode lists these defaults | https://github.com/xushengfeng/eSearch/issues/541 | read 2026-12-25

## 2. Known problems
- Open user report: 15.8.0 macOS arm64 code-signature crash or "damaged" message | https://github.com/xushengfeng/eSearch/issues/535 | read 2026-12-25

## 3. Reasons for care
- Reverse image search uploads the screenshot when chosen; online OCR and translation engines receive content | https://github.com/xushengfeng/eSearch | read 2026-12-25

## 4. Alternatives (and when each is better)
- Text Grab: Windows-only OCR with an edit window and transcription | https://textgrab.net | read 2026-12-25
- Stirling-PDF: better for PDF processing | https://github.com/Stirling-Tools/Stirling-PDF | read 2026-12-25

## 5. What our page adds
- The default network behaviour, sourced to the source code, with the setting to check
