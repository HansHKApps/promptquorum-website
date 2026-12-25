# AutoDoc (read for /power-local-llm/autodoc-review)

## 1. Not said up front
- Action items are currently omitted from generated notes while Next Steps is disabled; information classified as an action item can also be left out | https://getautodoc.com/faq | read 2026-12-25
- First run downloads local models and runtimes, about 10 GB of free space needed | https://github.com/DuetDisplay/AutoDoc (README, Download and System requirements) | read 2026-12-25
- 8 GB Macs and 8 GB Windows PCs are English-only, use the smaller llama3.2:3b notes model and wait longer after the meeting | https://github.com/DuetDisplay/AutoDoc (README, System requirements) | read 2026-12-25
- Ask AI (beta) appears only on computers that run qwen3:4b-instruct with GPU acceleration | https://github.com/DuetDisplay/AutoDoc (README) | read 2026-12-25
- The FAQ says paid team or enterprise tiers may come later, core local-first experience to remain accessible | https://getautodoc.com/faq | read 2026-12-25
## 2. Known problems
- Intel Macs and Windows on ARM are not supported; no Intel or Rosetta fallback | https://github.com/DuetDisplay/AutoDoc (README) | read 2026-12-25
- Microphone is labelled Me and combined system audio Them; individual remote participants are not identified | https://github.com/DuetDisplay/AutoDoc (README, Features) | read 2026-12-25
- No statement on code signing or notarization found on the site FAQ or README | https://getautodoc.com/faq | read 2026-12-25 (we found nothing; this is not a statement that it is unsigned)
## 3. Reasons for care
- Records screen, microphone and system audio; Terms make the user responsible for consents needed before recording others | https://getautodoc.com/terms | read 2026-12-25
- Terms: transcripts, summaries and AI notes may be inaccurate | https://getautodoc.com/terms | read 2026-12-25
- If Electron safeStorage is unavailable the encryption key is stored locally without OS protection | https://github.com/DuetDisplay/AutoDoc/blob/main/PRIVACY.md | read 2026-12-25
- Official updates can use a Cloudflare mirror with daily aggregate request totals; analytics and crash reports are opt-in | https://github.com/DuetDisplay/AutoDoc (README, Privacy) | read 2026-12-25
- No company address or country on the privacy, terms or home pages read (HQ flag left unset) | https://getautodoc.com/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Meetily (live transcription, Ollama summaries, paid Pro tier), Anarlog (bot-free notepad), MacParakeet (free GPL-3.0 Mac app) and Hovor (dictation first): see the tiles and reviews on this site | our assessment from existing tiles
## 5. What our page adds
- Requirements per platform, the models the README names, and one comparison with other local meeting tools
