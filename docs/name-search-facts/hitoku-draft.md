# Hitoku Draft (read for /power-local-llm/hitoku-draft-review)

Original source: https://hitoku.me/draft/ (NOT read: https://hitoku.me/robots.txt, fetched first on 2026-12-25, disallows ClaudeBot and other AI crawlers and carries `Content-Signal: ai-train=no`). Every fact below comes from the GitHub repository https://github.com/Saladino93/hitokudraft.

## 1. Not said up front
- Requires macOS 14.0+ and Apple Silicon (M1 or later); Xcode 16.0+ to build from source | https://github.com/Saladino93/hitokudraft (README, Requirements) | read 2026-12-25
- Models are not bundled; all download from Hugging Face on first use (Qwen3.5 0.5-6.5 GB, Gemma 4 2.6-3.7 GB, Parakeet 0.6 GB) | README, Models table | read 2026-12-25
- Since 1.8.0 voice editing and voice commands need an AI model; without one only dictation works | https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md (1.8.0, Changed) | read 2026-12-25
- Source is GPL-3.0 and the README says "or compile yourself"; a draft store text in the repo calls the download "one-time purchase, free updates" (price not stated) | LICENSE; README; docs/GUMROAD_DESCRIPTION.md | read 2026-12-25

## 2. Known problems
- README warning: Gemma 4 via LiteRT/WebGPU can allocate up to 10x the model size in Metal buffers; may destabilise Macs with 16 GB or less; recommends E2B | README (warning block) | read 2026-12-25
- KNOWN_ISSUES.md: on 2026-10-22 with LiteRT-LM 0.18.1 the memory spike and the deallocation crash were not reproduced on Gemma 4 E2B (maker's measurement; E4B and 12B open) | https://github.com/Saladino93/hitokudraft/blob/main/KNOWN_ISSUES.md | read 2026-12-25
- No GitHub release assets (tags only; the releases API list was empty on the first call) | GitHub API 2026-12-25 | read 2026-12-25

## 3. Reasons for care
- Network use listed in the in-app Help (changelog 1.6.7): optional web search and link opening, licence checks, update checks, model downloads; audio and transcripts processed on the Mac | CHANGELOG 1.6.7, Fixed | read 2026-12-25
- Licence check goes through Gumroad on every cold start, 7-day offline grace (older changelog entry) | CHANGELOG (security entry) | read 2026-12-25
- Cloud models (1.8.0): keys in macOS Keychain, consent sentence, calendar lookups never offered to cloud models; speech recognition, VAD and read-aloud stay local | docs/CLOUD_LLM_SPEC.md; CHANGELOG 1.8.0 | read 2026-12-25
- Licence text is GPL-3.0 but ACKNOWLEDGMENTS.md calls the app "a commercial macOS application" and lists HitokuInference as "Proprietary" | LICENSE; ACKNOWLEDGMENTS.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- VoiceInk: Mac dictation, GPL-3.0 source, paid one time, optional cloud (see voiceink-review)
- Superwhisper: also Windows, Linux, iPhone, Android; closed source (see superwhisper-review)
- Handy: free MIT dictation for Windows, macOS and Linux (see handy-review)
- MacWhisper: Mac transcription (see macwhisper-review)

## 5. What our page adds
- One place for the Apple Silicon requirement, the memory warning, the licence/price mismatch inside the repository and the data-flow list, with the unread website flagged.
- Last upstream update: 2026-11-01 (CHANGELOG 1.8.0; commit "v1.8.0: release Hitoku Draft 1.8.0 (build 29)" 2026-11-01T20:21Z). Not stale on 2026-12-25 (54 days).
- HQ: repository names no company, address or country; no flag.
