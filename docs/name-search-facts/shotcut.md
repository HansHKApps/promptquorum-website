# Shotcut (read for /power-local-llm/shotcut-review)

## 1. Not said up front
- Text to Speech needs Docker and downloads a 13.2 GB image (mltframework/kokorodoki) | https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp | read 2026-12-25
- Speech to Text models are not bundled since 25.07; downloaded from Hugging Face, about 32 MB to 3.1 GB | https://www.shotcut.org/download/releasenotes/ , src/qml/extensions/whispermodel.qml | read 2026-12-25
- Microsoft Store copy is paid (US $11.49, DE/FR/ES 11,49 EUR, JP 1,350 JPY, BR R$ 42,95, KR 14,400 KRW) with free trial; website download free | https://apps.microsoft.com/detail/9PLNFFL3P6LR (store catalogue) | read 2026-12-25
## 2. Known problems
- Maker: occasional transcription errors; no more TTS voices or languages | https://www.shotcut.org/download/releasenotes/ | read 2026-12-25
- Non-project Linux builds lack whisper-cli (maker forum reply) | https://forum.shotcut.org/t/51667 | read 2026-12-25
## 3. Reasons for care
- 26.9.27 fixed security flaws in upgrade and Whisper downloads | https://www.shotcut.org/download/releasenotes/ | read 2026-12-25
- Maker: no personal data collected, no analytics; Microsoft Store excepted | https://www.shotcut.org/FAQ/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenChatCut: agent-driven editing; OpenShorts: clips from long videos; Short Video Factory: videos from a prompt (our reviews and directory records)
## 5. What our page adds
- The Docker size, the model downloads and the store price in one place.
