# NeuralNote (read for /power-local-llm/neuralnote-review)

## 1. Not said up front
- The MuScriptor model weights are CC BY-NC 4.0, non-commercial only | https://github.com/DamRsn/NeuralNote#license | read 2026-12-25
- The original model cards add conditions of use, including rights to the music transcribed | https://huggingface.co/DamRsn/muscriptor-gguf/blob/main/NOTICE.md | read 2026-12-25

## 2. Known problems
- GPU transcription on Intel Macs gives wrong notes; the fix (CPU only) was merged after release 2.2.1 | https://github.com/DamRsn/NeuralNote/pull/291 | read 2026-12-25
- Open issues report GPU crashes on some cards | https://github.com/DamRsn/NeuralNote/issues | read 2026-12-25
- The Windows installer is not code signed | https://github.com/DamRsn/NeuralNote#install | read 2026-12-25

## 3. Reasons for care
- Apache-2.0 covers the code only, not the weights | https://github.com/DamRsn/NeuralNote#license | read 2026-12-25

## 4. Alternatives (and when each is better)
- Ultimate Vocal Remover: split a mix into stems first (no MIDI); Remiqora: local music studio (our reviews) | https://www.promptquorum.com/directory | read 2026-12-25
- NeuralNote 1.x used Spotify's Basic Pitch and is still on GitHub | https://neuralnote.co/ | read 2026-12-25

## 5. What our page adds
- Licence split, upstream conditions and the Intel Mac GPU issue in one place, in 9 languages
