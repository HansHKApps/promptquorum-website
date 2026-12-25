# STranslate (read for /power-local-llm/stranslate-review)

## 1. Not said up front
- Ollama support is a separate plugin download; its preset model list is qwen3.5, minimax-m2.5:cloud, glm-5:cloud | https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs | read 2026-12-25
- Ollama cloud models run on Ollama's cloud service | https://docs.ollama.com/cloud | read 2026-12-25

## 2. Known problems
- 2.0.12 release notes: HTTP logs could record API keys and access tokens in plain text; fixed (issue #835) | https://github.com/STranslate/STranslate/releases/tag/v2.0.12 | read 2026-12-25
- Open user reports: freezes (#640), white window in a VM (#818) | https://github.com/STranslate/STranslate/issues | read 2026-12-25

## 3. Reasons for care
- Privacy policy (Chinese, 2025-09-22): no personal data collected, no analytics | https://github.com/STranslate/STranslate/blob/main/PRIVACY.md | read 2026-12-25
- Preinstalled plugins include online services (Google, Microsoft, DeepL, Baidu and others) | https://github.com/STranslate/STranslate/tree/main/src/Plugins | read 2026-12-25

## 4. Alternatives (and when each is better)
- Argos Translate: offline library; LibreTranslate: self-hosted server; Immersive Translate: browser and phone | our own reviews

## 5. What our page adds
- Which parts are local, the cloud entries in the Ollama preset list, the log fix.
