# TTS WebUI (read for /power-local-llm/tts-webui-review)

## 1. Not said up front
- MusicGen and AudioGen weights are CC BY-NC 4.0; Tortoise weight licence is listed as unknown; some dependencies are non-permissive (encodec, diffq CC BY-NC 4.0) | https://github.com/rsxdalv/TTS-WebUI#license | read 2026-12-25
- The website home, installation and models pages do not mention model licences (we found none) | https://ttswebui.com/ , /installation/ , /models/ | read 2026-12-25
- AMD GPU choice is labelled "ROCM, Linux only" | https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go | read 2026-12-25
- Each model needs 2-8 GB on top of the app | https://github.com/rsxdalv/TTS-WebUI#installation | read 2026-12-25
## 2. Known problems
- 3.0.0 installed through winget puts the app into winget's shared Links folder unless --root is passed | https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md | read 2026-12-25
- Maintainer status list of 2026-12-22: 29 open issues; fixes on main are partly not in a release and not run with a real model or GPU | https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md | read 2026-12-25
- Website installation page lists Docker ports 3000 and 7770 (and a zip method it labels Legacy) while the README describes one port, 7770 | https://ttswebui.com/installation/ | read 2026-12-25
- Project README rules out impersonation with the models | https://github.com/rsxdalv/TTS-WebUI#ethical-and-responsible-use | read 2026-12-25
- Docker: recreating the container removes installed engines and the model cache unless named volumes are uncommented | https://github.com/rsxdalv/TTS-WebUI#docker-setup | read 2026-12-25
## 3. Reasons for care
- An installed extension is trusted code and runs with the user's rights | https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md | read 2026-12-25
- The control port has no password and can install and run code (Docker opt-in) | https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker | read 2026-12-25
- Built-in MiniMax Cloud TTS sends text to MiniMax; the Assistant tab can call cloud LLM APIs | README; documentation/core-rewrite/ASSISTANT.md, EXT-MINIMAX.md | read 2026-12-25
- No privacy-policy or imprint page found (privacy, privacy-policy, impressum, terms, about return 404) | https://ttswebui.com/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Voicebox: a desktop voice studio | /power-local-llm/voicebox-review (directory tile)
- Coqui TTS: a Python library to script against | /power-local-llm/coqui-tts-review
- Izwi: speech to text and text to speech in one runtime | /power-local-llm/izwi-review
- VoiceStudio: AGPL-3.0 studio with dubbing, paid Pro build | /power-local-llm/voicestudio-review
## 5. What our page adds
- Licence, platform and install caveats in one place; comparison with reviewed apps.
