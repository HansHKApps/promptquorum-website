# AutoSubs (read for /power-local-llm/autosubs-review)

## 1. Not said up front
- Translation other than Whisper to English and Canary between its languages uses Google Translate | https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src/lib/languages.ts | read 2026-12-25
- The translation client sends subtitle text to translate.googleapis.com, described in code as unofficial | https://github.com/tmoroney/auto-subs/blob/v3.11.0/AutoSubs-App/src-tauri/crates/transcription-engine/src/translation_client.rs | read 2026-12-25

## 2. Known problems
- The Mac App Store version of DaVinci Resolve is not supported | https://github.com/tmoroney/auto-subs#readme | read 2026-12-25

## 3. Reasons for care
- The optional MMS forced-alignment weights are CC BY-NC 4.0 (noncommercial) | https://github.com/tmoroney/auto-subs#model-licensing | read 2026-12-25
- The website and README say nothing leaves the machine, which the translation code contradicts for most target languages | https://tom-moroney.com/auto-subs/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- Subtitle Edit: full subtitle editing; Buzz Captions and Vibe: plain transcription (our reviews) | https://www.promptquorum.com/directory | read 2026-12-25

## 5. What our page adds
- Translation routes, aligner licence and editor requirements in one place, in 9 languages
