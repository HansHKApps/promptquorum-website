# JesType (read for /power-local-llm/jestype-review)

## 1. Not said up front
- Homepage lists "Lifetime updates", but the Terms say the license key includes 12 months of free updates; afterwards the software keeps working and further updates need a new license | https://jestype.com/terms/ | read 2026-12-25
- Docs say "One payment, yours forever. All updates included." (no 12-month term mentioned) | https://jestype.com/docs/ | read 2026-12-25
- 25 languages are "auto-detected" but not listed in full; Japanese, Korean, Chinese and Arabic are not named | https://jestype.com/docs/ | read 2026-12-25
- Paid license works offline up to 30 days between checks; the 48-hour trial needs a connection | https://jestype.com/download/ | read 2026-12-25
## 2. Known problems
- Intel Macs not supported (Apple Silicon M1-M4, macOS 13.4+) | https://jestype.com/ | read 2026-12-25
- Windows installer is unsigned (macOS DMG signed and notarized) | https://github.com/NadiemElSherif/jestype-releases/releases/tag/v0.1.12 | read 2026-12-25
- Troubleshooting lists shortcut conflicts and paste failing after an update (Accessibility entry may need re-adding) | https://jestype.com/docs/ | read 2026-12-25
- Version 0.1.x: early product; no accuracy or speed figures published ("Not published") | https://jestype.com/fact-sheet/ | read 2026-12-25
## 3. Reasons for care
- Privacy policy: audio, transcripts, history, keystrokes stay on device; no analytics or telemetry; license data (email, device ID, computer name) in Cloudflare D1 hosted in the EU; IP logged temporarily | https://jestype.com/privacy/ | read 2026-12-25
- Optional AI cleanup is off by default; cloud provider (OpenRouter default) receives transcript text only, local server at 127.0.0.1 possible | https://jestype.com/docs/ | read 2026-12-25
- No HIPAA or other compliance certification | https://jestype.com/llms.txt | read 2026-12-25
- Closed source, Terms forbid reverse engineering; no repository (jestype-releases holds release files) | https://jestype.com/terms/ | read 2026-12-25
- Terms: refund within 14 days if not yet downloaded or activated; the 14-day withdrawal right is waived once download or activation begins | https://jestype.com/terms/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Superwhisper (free plan, more platforms), VoiceTypr (same platforms and one-time price, AGPL source), Handy (free, MIT) | PromptQuorum directory tiles | read 2026-12-25
## 5. What our page adds
- The license-term mismatch, the model sizes and memory per model, and the data flow in one place
