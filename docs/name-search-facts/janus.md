# Janus (read for /power-local-llm/janus-review)

## 1. Not said up front
- The README says Janus checks GitHub once a day for a newer release by default; Settings, Check for updates, or "Use only this PC" switches it off. | https://github.com/Vibra-Ingenn/Janus | read 2026-12-25
- The product page offers a Windows installer (Setup_Janus.exe) and says "On Linux, build it from source"; the GitHub release v0.4.0 lists both Janus-windows.zip and Janus-linux.tar.gz. | https://adeptuscamini.com/janus.html ; https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0 | read 2026-12-25
- Cloud routing (OpenRouter, Gemini, Claude model names) works with the user's own key; "Use only this PC" keeps requests local. | https://adeptuscamini.com/janus.html | read 2026-12-25
- The request log stores time, app, model and where it ran, never the words. | https://github.com/Vibra-Ingenn/Janus | read 2026-12-25

## 2. Known problems
- The installer file on the product page was last modified 2026-11-25 (HTTP header, 37,951,342 bytes) while the GitHub release v0.4.0 was published 2026-12-08; the page says 36 MB. | https://adeptuscamini.com/janus.html ; https://github.com/Vibra-Ingenn/Janus/releases | read 2026-12-25
- macOS and arm64 are untested per the README; Linux is supported for linux/amd64. | https://github.com/Vibra-Ingenn/Janus | read 2026-12-25
- Windows SmartScreen note on the product page for the unsigned installer. | https://adeptuscamini.com/janus.html | read 2026-12-25

## 3. Reasons for care
- Privacy policy headed "Vibra-Ingenn", "zero telemetry"; it names no country. | https://adeptuscamini.com/privacy.html | read 2026-12-25
- About page: one-person workshop in Los Angeles, California, US. | https://adeptuscamini.com/about.html | read 2026-12-25
- Local endpoint: http://127.0.0.1:8990/v1. | https://github.com/Vibra-Ingenn/Janus | read 2026-12-25
- Downloads from Hugging Face are SHA-256 verified and resumable (0.4.0 notes). | https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0 | read 2026-12-25

## 4. Alternatives (and when each is better)
- LM Studio: a mature desktop app with its own model browser. | /power-local-llm/lm-studio-review
- Lemonade: a local server with AMD focus. | /power-local-llm/lemonade-review
- llama-swap: model swapping in front of llama.cpp. | /power-local-llm/llama-swap-review
- Ollama: the common command-line runner. | /power-local-llm/ollama-review

## 5. What our page adds
- The daily GitHub check next to the "zero telemetry" wording, the Windows/Linux packaging gap and a comparison with four reviewed tools.
