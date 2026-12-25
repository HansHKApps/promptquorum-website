# WhisperX (read for /power-local-llm/whisperx-review)

## 1. Not said up front
- Diarization runs on pyannote-audio, whose telemetry config has metrics_enabled: true (endpoint otel.pyannote.ai); PYANNOTE_METRICS_ENABLED=0 turns it off; WhisperX does not set it | https://github.com/pyannote/pyannote-audio/blob/main/src/pyannote/audio/telemetry/config.yaml | read 2026-12-25
- Diarization needs a Hugging Face token and acceptance of a gated model (CC-BY-4.0) | https://huggingface.co/pyannote/speaker-diarization-community-1 | read 2026-12-25
## 2. Known problems
- README limitations: words with digits/symbols get no timing; overlapping speech poor; diarization far from perfect; language-specific alignment model needed | https://github.com/m-bain/whisperX | read 2026-12-25
## 3. Reasons for care
- pyannote describes telemetry as optional and anonymous; records model/pipeline name, file duration, speaker counts | https://github.com/pyannote/pyannote-audio#telemetry | read 2026-12-25
- Latest stable release is 3.8.6 (2026-05-25); main has newer commits (2026-12-24) | https://pypi.org/project/whisperx/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- faster-whisper / whisper.cpp: engines only; TranscriptionSuite and Vibe: graphical apps (our reviews and directory records)
## 5. What our page adds
- The telemetry default and its off switch stated first, in nine languages.
