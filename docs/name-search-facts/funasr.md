# FunASR (read for /power-local-llm/funasr-review)

## 1. Not said up front
- Toolkit code is MIT; pretrained weights are licensed per model card | https://github.com/modelscope/FunASR | read 2026-12-25
- FunASR Model License: attribution and model names required; "unjustified denigration, malicious smearing" is stated to forfeit licences; governing law left as "[Country/Region]" | https://github.com/modelscope/FunASR/blob/main/MODEL_LICENSE | read 2026-12-25
- SenseVoiceSmall card uses funasr-model-license v1.1; paraformer-zh, Fun-ASR-Nano and MLT-Nano cards say apache-2.0 | huggingface.co model API | read 2026-12-25
## 2. Known problems
- Support in one model or adapter does not imply support in every serving backend | README | read 2026-12-25
## 3. Reasons for care
- Example server and funasr-server: no gateway authentication or upload size limit; default listener 0.0.0.0 | https://github.com/modelscope/FunASR/blob/main/examples/openai_api/SECURITY.md | read 2026-12-25
- Version check against PyPI unless disable_update | funasr/utils/version_checker.py | read 2026-12-25
## 4. Alternatives (and when each is better)
- faster-whisper (MIT Whisper inference), WhisperX (word timestamps), SpeechBrain (training toolkit)
## 5. What our page adds
- Licence split and server defaults next to the install steps
