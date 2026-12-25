# SDAI (read for /power-local-llm/sdai-review)

## 1. Not said up front
- ChatGPT OAuth uses an unofficial backend, Beta, text-to-image only | https://sdai.moroz.cc/providers/chatgpt-oauth.html | read 2026-12-25
- On-device engines differ by platform and build flavor; F-Droid build lacks MediaPipe | https://github.com/ShiftHackZ/SDAI-KMP | read 2026-12-25

## 2. Known problems
- Open issue 822: Android remote generation fails ("Max frame size switch is not supported in OkHttp engine", 1.3.1 or newer) | https://github.com/ShiftHackZ/SDAI-KMP/issues/822 | read 2026-12-25
- iOS local support beta, Android experimental; AUTOMATIC1111 backend: latest release v1.10.1 (2025-02-09), last default-branch commit 2024-07-27 | https://github.com/ShiftHackZ/SDAI-KMP | read 2026-12-25

## 3. Reasons for care
- Remote providers receive prompts and input images; NSFW/safety-checker setting for AI Horde, Fal.ai, Core ML | https://sdai.moroz.cc/privacy.html and README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Draw Things: Apple devices, own local engine. Easy Diffusion: server on a computer. | PromptQuorum tiles

## 5. What our page adds
- Which options run on the phone, which send data out and which is unofficial.
