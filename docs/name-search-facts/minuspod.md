# MinusPod (read for /power-local-llm/minuspod-review)

## 1. Not said up front
- Without an LLM a fresh install usually finds zero ads on a regular podcast feed until patterns exist | https://minuspod.app/docs/limitations/ | read 2026-12-25
- The Mac app serves feeds only while it is open and the Mac is awake; Pocket Casts, Overcast and Castro need an internet-reachable feed address | https://minuspod.app/docs/installation/ | read 2026-12-25
- Docker host minimum is 2 CPU cores and 8 GB RAM; local Ollama sizing is 8 GB VRAM (qwen3:8b), 12 GB (qwen3:14b), per the maker's own testing | https://minuspod.app/docs/llm-providers/ | read 2026-12-25
## 2. Known problems
- A cut can miss part of an ad or take a few seconds of the show | https://minuspod.app/docs/limitations/ | read 2026-12-25
- Open user report: manual RPM/TPM cap aborts and restarts in-progress episodes | https://github.com/ttlequals0/MinusPod/issues/1273 | read 2026-12-25
- Open user report: manual daily cap resets at 00:00 UTC only | https://github.com/ttlequals0/MinusPod/issues/1274 | read 2026-12-25
- Non-English shows: transcription defaults to English, language must be set | https://minuspod.app/docs/limitations/ | read 2026-12-25
## 3. Reasons for care
- Every LLM request carries transcript text and episode metadata; audio clips only with "Send audio to the ad reviewer" on | https://minuspod.app/docs/llm-providers/ | read 2026-12-25
- YouTube feeds use yt-dlp, which the README says can conflict with YouTube's terms; personal use only | https://github.com/ttlequals0/MinusPod#readme | read 2026-12-25
- Culvert relay (Beta) passes feeds and audio through a relay; AdSieve (Beta) sends data only when chosen | https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8 ; https://minuspod.app/docs/security-and-storage/ | read 2026-12-25
- Docs describe a wrapper running MinusPod on a Claude Max subscription instead of API credits (not reviewed; check Anthropic terms) | https://minuspod.app/docs/llm-providers/ | read 2026-12-25
- No privacy policy, imprint, company or country on the site (/privacy and /docs/privacy 404) | https://minuspod.app | read 2026-12-25
## 4. Alternatives (and when each is better)
- No other podcast ad remover review on the site; neighbours: AudioGhost, Ultimate Vocal Remover, AudioScript (local audio tools, different jobs) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- What stays local, what goes to an LLM provider, and what to check before the YouTube option, in one place.
