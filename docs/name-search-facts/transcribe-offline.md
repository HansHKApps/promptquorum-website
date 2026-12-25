# Transcribe Offline (read for /power-local-llm/transcribe-offline-review)

## 1. Not said up front
- README lists Windows and macOS downloads on GitHub; the GitHub repository and both download links returned 404. The current website and release 2.1.3 offer Linux AppImages only. | https://gitlab.com/openresearchtools/transcribeoffline | read 2026-12-25
- AppImage downloads: about 644 MB (amd64), 734 MB (arm64); models are separate (Whisper Turbo 1.62 GB, Large v3 3.1 GB, Voxtral Q4_0 2.5 GB, diarisation 0.47 GB, Qwen 3.5 9B Q4_K_M 5.63 GB, optional). | GitLab package files; src/main.rs | read 2026-12-25
## 2. Known problems
- Maker calls it a hobby development effort without funding for code signing. | README | read 2026-12-25
- Anonymisation is beta; maker asks for manual review. | README | read 2026-12-25
- No open issues list checked beyond the GitLab mirror (no issues returned).
## 3. Reasons for care
- "No software can guarantee absolute privacy or security" (maker). | https://transcribeoffline.com | read 2026-12-25
- Diarisation model is a conversion under the NVIDIA Open Model License, not MIT; conversions are not upstream-official. | https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf ; README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Vibe: Windows or Mac needed. TranscriptionSuite: Windows/Mac too, local API server. Meetily: meeting summaries. Handy: push-to-talk dictation. | our reviews | read 2026-12-25
## 5. What our page adds
- Which downloads work today, the download sizes and the model licence caveat. Not tested by PromptQuorum.
