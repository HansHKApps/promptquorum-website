# Click'n'Translate (read for /power-local-llm/click-n-translate-review)

## 1. Not said up front
- Google Translate works without a key; offline desktop translation needs a language model downloaded in Settings, Engines and API | https://github.com/jabrailkhalil/clickntranslate (README, "Help and links") | read 2026-12-25
- Offline engines are Argos Translate and Hy-MT; the page gives no model sizes, sources, disk or RAM needs, and says models must be downloaded first | https://translate.clickn.dev/en/how-it-works/ | read 2026-12-25
- The product page states no CPU, RAM or disk requirement for the desktop builds | https://translate.clickn.dev/en/ | read 2026-12-25
- Installer sizes on the release page: Windows 220 MB, Mac Apple Silicon 217 MB, Mac Intel 268 MB, Linux AppImage 343 MB, Android APK 64 MB | https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3 | read 2026-12-25

## 2. Known problems
- Accuracy depends on font and image quality; capture restrictions can block games, borderless or windowed mode may be needed | https://translate.clickn.dev/en/ | read 2026-12-25
- Mac and Linux users on 1.8.1 or earlier must install the first upgrade by hand | https://translate.clickn.dev/en/ | read 2026-12-25
- Intel Mac and Linux builds exist, but only x86_64 Linux; Android is ARM64 only | README download table | read 2026-12-25

## 3. Reasons for care
- Windows and Mac builds use a self-signed "jabrailkhalil" certificate; Windows may show SmartScreen or Defender warnings; the Mac app is not notarized; a matching SHA-256 checks the file only, not antivirus approval | https://translate.clickn.dev/en/ | read 2026-12-25
- Online engines receive the translated text; with image input on a vision API the selected image is sent | https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md (effective 2026-10-24) | read 2026-12-25
- Desktop policy: no account, ads, analytics or developer-operated telemetry; histories optional and local; update checks outside the Microsoft Store build | same | read 2026-12-25
- The website clickn.dev uses visitor analytics (separate from the app) | https://clickn.dev/en/privacy/ | read 2026-12-25
- Licence GPL-3.0 | https://github.com/jabrailkhalil/clickntranslate (LICENSE) | read 2026-12-25
- No traffic inspection and no hands-on test by PromptQuorum (stated as "not done", not as "none").

## 4. Alternatives (and when each is better)
- LunaTranslator: visual novels, text hooks and OCR, built-in llama.cpp panel for local GGUF models; Windows only | /power-local-llm/lunatranslator-review (tile read 2026-12-25)
- STranslate: Windows tool for selected text and screenshots with plugin services incl. local MTranServer or Ollama | /power-local-llm/stranslate-review
- Argos Translate: offline Python library; one of this app's offline engines | /power-local-llm/argos-translate-review

## 5. What our page adds
- Local versus online parts separated, platform builds with sizes, unsigned-build facts and neutral alternatives in one place. No testing claim.
