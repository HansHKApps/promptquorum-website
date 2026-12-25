# Cutawan (read for /power-local-llm/cutawan-review)

## 1. Not said up front
- AI clip finding needs a connection you set up (ChatGPT sign-in via Codex beta, OpenAI-compatible API key, OpenRouter); only "Local captions only" works with no AI connection | https://github.com/JeremySNR/cutawan (README, "Download and get started") | read 2026-12-25
- Analysis sends transcripts and sampled frames to the chosen connection; the full video is not uploaded | README FAQ | read 2026-12-25
- The OpenAI base URL setting can point to Azure OpenAI, Groq, LM Studio, Ollama or any endpoint with /v1/chat/completions; speech can use a local Whisper server (faster-whisper, whisper.cpp) | README FAQ | read 2026-12-25
- Release assets: Windows installer 209 MB, macOS Apple Silicon DMG 186 MB, Linux AppImage 214 MB | https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1 | read 2026-12-25

## 2. Known problems
- Mac download supports Apple Silicon only; Intel Macs have no published installer | README setup notes | read 2026-12-25
- Builds before v0.10.0 do not show the first-run wizard | README setup notes | read 2026-12-25

## 3. Reasons for care
- Mac build is not signed with an Apple Developer ID or notarized; macOS may need System Settings, Privacy and Security, Open Anyway | README setup notes | read 2026-12-25
- ChatGPT/Codex route is a beta integration that needs the Codex CLI signed in with ChatGPT and Python 3.10+ | README setup notes | read 2026-12-25
- Dubbing sends text to OpenAI or OpenRouter speech services; speaker detection runs on the device (ONNX Runtime) | README | read 2026-12-25
- No privacy policy page found on the website; footer reads "Cutawan contributors", no country | https://cutawan.xyz | read 2026-12-25
- Licence MIT | https://github.com/JeremySNR/cutawan (LICENSE) | read 2026-12-25
- No traffic inspection and no hands-on test by PromptQuorum (stated as "not done", not as "none").

## 4. Alternatives (and when each is better)
- AutoClip: desktop app that cuts long videos into captioned clips with local or cloud models | /power-local-llm/autoclip-review
- Short Video Factory: prompt and your clips to short videos with script, voice-over and subtitles | /power-local-llm/short-video-factory-review
- FunClip: self-hosted clipping with FunASR transcription and an LLM | /power-local-llm/funclip-review

## 5. What our page adds
- Local versus sent-out parts separated, platform builds with sizes, unsigned-build facts and neutral alternatives in one place. No testing claim.
