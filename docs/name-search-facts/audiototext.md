# AudioToText (read for /power-local-llm/audiototext-review)

## 1. Not said up front
- audiototext.py runs pip install on every start unless --skip-install is given | https://github.com/carleslc/AudioToText/blob/master/audiototext.py | read 2026-12-25
- No LICENSE file and no licence statement in the repository | https://github.com/carleslc/AudioToText | read 2026-12-25
- No releases or tags, so no version number | https://github.com/carleslc/AudioToText/releases | read 2026-12-25
- DeepL translation is an optional cloud call with a key (README states a free monthly character quota) | https://github.com/carleslc/AudioToText#readme | read 2026-12-25
## 2. Known problems
- CPU execution works but is much slower than GPU (maintainer) | https://github.com/carleslc/AudioToText#readme | read 2026-12-25
- No open issues seen on 2026-12-25 | https://github.com/carleslc/AudioToText/issues | read 2026-12-25
## 3. Reasons for care
- The script changes the Python environment (installs and upgrades pinned packages); use a virtual environment (our assessment from the code)
- With the Colab notebook the audio goes to Google's servers; with --api_key it goes to OpenAI | https://github.com/carleslc/AudioToText#readme | read 2026-12-25
- No privacy policy or imprint found | https://carleslc.me/AudioToText/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Vibe (desktop window), Buzz (desktop window with live transcription), TranscriptionSuite, whisper.cpp
## 5. What our page adds
- What the script installs on start, where audio goes per route, and the missing licence in one place
