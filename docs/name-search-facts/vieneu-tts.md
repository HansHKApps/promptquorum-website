# VieNeu-TTS (read for /power-local-llm/vieneu-tts-review)

## 1. Not said up front
- The v4 model shown on the site is proprietary and not in the repository; open source ends at v3 Turbo | https://github.com/pnnbao97/VieNeu-TTS#readme | read 2026-12-25
- Audio watermarking in the open package applies only with the optional watermark extra | https://github.com/pnnbao97/VieNeu-TTS/blob/main/src/vieneu/base.py | read 2026-12-25

## 2. Known problems
- int8 mode can produce garbled audio on CPUs without VNNI | https://github.com/pnnbao97/VieNeu-TTS#readme | read 2026-12-25

## 3. Reasons for care
- Web app and API send text and cloning samples to VieNeu servers | https://www.vieneu.io/#/legal/privacy | read 2026-12-25
- Cloning needs the speaker's permission; that is the user's responsibility | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | read 2026-12-25

## 4. Alternatives (and when each is better)
- Piper TTS: light CPU speech; Voicebox: desktop voice studio; Fish Speech: research-licensed expressive speech (our reviews) | https://www.promptquorum.com/directory | read 2026-12-25

## 5. What our page adds
- The open/closed split, watermark default and data flow in one place, in 9 languages
