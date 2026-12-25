# Kaman AI Translator (read for /power-local-llm/kaman-ai-translator-review)

## 1. Not said up front
- README names Ollama and LM Studio as local servers that keep translation on the machine; the project page on mhkaman.com lists Gemini and OpenAI-compatible APIs and does not mention a local server | https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator | read 2026-12-25
- Cloud providers bill separately; the app shows a cost estimate warning for the paid Claude API | https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator | read 2026-12-25
- Requirements: 64-bit Windows 10/11, Core i3 4th gen, 2 GB RAM (4 GB recommended), about 500 MB disk, installer about 165 MB, internet | https://mhkaman.com/en/projects/kaman-ai-translator/ | read 2026-12-25
## 2. Known problems
- Windows only; installer is not code-signed, SmartScreen may warn | README | read 2026-12-25
- Scanned pages need a vision-capable model; text-only local models cannot read them (developer's own article) | https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/ | read 2026-12-25
- Direct right-to-left PDF output is on the roadmap only; HTML export is the current route (same article) | read 2026-12-25
## 3. Reasons for care
- Licence changed: releases up to v3.3.0 MIT, later GPL-3.0; bundled components under AGPL-3.0 and GPL-3.0 | README | read 2026-12-25
- Optional built-in secure connection carries the app's provider requests, key-page access, connectivity checks and update downloads; README says book text and keys are not part of the checks or downloads | README | read 2026-12-25
- Developer's article says QC passes roughly double the cost | article above | read 2026-12-25
- No privacy policy, terms or impressum page found on mhkaman.com (we found nothing; not proof none exists) | https://mhkaman.com | read 2026-12-25
## 4. Alternatives (and when each is better)
- Argos Translate (offline library), LibreTranslate (self-hosted API), Immersive Translate (browser and phone) | /power-local-llm/argos-translate-review | read 2026-12-25
## 5. What our page adds
- Local-server option from the README set against the project page, plus requirements, licence history and data flow in one place
