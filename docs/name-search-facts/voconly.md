# Voconly (read for /power-local-llm/voconly-review)

## 1. Not said up front
- The home page says "100% local processing", but the AI polish step is a separate LLM step: supported services are Ollama (local) and online providers OpenAI (GPT), Anthropic (Claude) and other OpenAI-API-compatible providers; the home page lists 15+ providers (Ollama, OpenAI, Claude, Gemini, DeepSeek, Qwen, GLM, Kimi, Groq). Speech recognition itself is local ("currently only supports local models") | https://www.voconly.com/en/faq/ and https://www.voconly.com/en/ | read 2026-12-26
- Double-tapping the shortcut when ending a recording outputs the raw transcript and skips AI; single tap goes through AI once an AI service is configured | FAQ | read 2026-12-26
- Windows x64 and macOS Apple Silicon only (assets: x64-setup.exe, aarch64.dmg); Linux "not planned" | https://github.com/xinkyle/Voconly (README), releases API | read 2026-12-26
- Speech models are a separate download, 0.5 GB to 2 GB each | FAQ | read 2026-12-26
- Windows shows "Windows protected your PC"; macOS shows "file is damaged" or "cannot verify developer" because the app is not Apple-signed; manual trust needed on first use | README, FAQ | read 2026-12-26
- Data export is not currently supported; history stored locally in history.db | FAQ | read 2026-12-26

## 2. Known problems
- Open GitHub items on 2026-12-26: 20 (issues and pull requests, API count); user reports include #29 (text recognized but not pasted into a dialog box, 2026-12-21), #34 (user dictionary words not passed to local ASR models, 2026-12-23), #38 (macOS window and permission pop-up problems, 2026-12-23) | https://github.com/xinkyle/Voconly/issues | read 2026-12-26
- Whisper models can "hallucinate" "Thank you" on silence (maker's FAQ) | FAQ | read 2026-12-26
- Site inconsistency: FAQ structured data says Voconly supports models "including OpenAI Whisper, Groq, DeepSeek, Gemini", while the FAQ text says it supports local models only for speech recognition | FAQ | read 2026-12-26
- Project age: repository created 2026-07-03; six releases 0.5.29 (2026-11-10) to 0.5.34 (2026-12-21) | GitHub API | read 2026-12-26

## 3. Reasons for care
- Cloud LLM provider receives the transcribed text when selected (own statement of cloud providers; FAQ calls Ollama the privacy-safe choice) | FAQ | read 2026-12-26
- No privacy policy page found (/en/privacy/ returned 404); privacy statements come from FAQ, README and about page | read 2026-12-26
- Single independent developer ("老幸.AI"); no company address or country in the sources read; README says MIT, copyright Xing Yong | about page, README | read 2026-12-26

## 4. Alternatives
- Handy, Whispering (free, local or cloud), VoiceTypr (Mac/Windows, paid) - our reviews

## 5. What our page adds
- Separates the local speech step from the optional cloud text step, platform limits, install warnings.
