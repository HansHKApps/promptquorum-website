# DeLive (read for /power-local-llm/delive-review)

## 1. Not said up front
- 11 of the 14 ASR backends are cloud services with their own API keys; the 3 local ones (OpenAI-compatible, FunASR/SenseVoice, whisper.cpp) are windowed batch, no live streaming; translation and diarization are listed for cloud providers. | https://docs.delive.me/guide/providers | read 2026-12-25
## 2. Known problems
- User report (open): earlier live text disappears with local whisper.cpp on 2.2.4; developer said a fix was planned. | https://github.com/XimilalaXiang/DeLive/issues/12 | read 2026-12-25
## 3. Reasons for care
- macOS builds unsigned; Windows SmartScreen. | https://github.com/XimilalaXiang/DeLive/releases/tag/v2.3.1 | read 2026-12-25
- Cloud engines receive the audio; AI review sends text to the configured model service. | https://delive.me | read 2026-12-25
## 4. Alternatives (and when each is better)
- Meetily (local meeting notes), Anarlog (meeting notepad), TranscriptionSuite (fully local). | PromptQuorum tiles | read 2026-12-25
## 5. What our page adds
- The local/cloud split in one place. No testing claimed.

## Freshness
- Stable v2.3.1 2026-12-15; v2.4.0-beta.4 prerelease and default-branch release commit 2026-12-16. | https://github.com/XimilalaXiang/DeLive/releases | read 2026-12-25
