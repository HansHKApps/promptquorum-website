# OpenHack (read for /power-local-llm/openhack-review)

## 1. Not said up front
- README calls it "a local AI security scanner" but states "Required source excerpts and paths are sent to your chosen remote AI provider; scanning is not offline inference." | https://github.com/openhackai/OpenHack/blob/main/README.md | read 2026-12-25
- A custom endpoint works with model servers on your machine (vLLM, Ollama, LM Studio); scans need a model that supports tool calling | README "Providers" | read 2026-12-25
- Pentests need OpenAI, Morph, Silk Compute or an OpenAI-compatible endpoint; "a Codex or Claude Code subscription cannot run a pentest yet"; Docker required | README | read 2026-12-25
- Releases: macOS and Linux only (glibc, no Alpine/musl); Windows downloads deferred | README "Release status" and release v2.1.1 assets | read 2026-12-25
## 2. Known problems
- License changed: AGPL-3.0-only from the license-change commit; v2.0.0 and earlier MIT | README "License" | read 2026-12-25
- "Findings are AI source reviews, not proof of a successful runtime exploit"; scan marked Partial does not mean clean | README | read 2026-12-25
- Saved API keys are local plaintext in credentials.json with owner-only permissions | README "Data and source handling" | read 2026-12-25
## 3. Reasons for care
- Only test systems you are authorised to test; each engagement records who authorised it; pentest traffic carries an X-OpenHack-Engagement header | README "Pentests" | read 2026-12-25
- Telemetry: one anonymous event at install and one per update (OS, CPU type, version, random install ID), switchable off; update check asks GitHub | README | read 2026-12-25
- Optional OpenHack sign-in for test inboxes is off by default (OPENHACK_ACCOUNT=1) | README | read 2026-12-25
- Company: OpenHack, Inc.; terms s16.1 Delaware law and courts; privacy policy names no country | https://openhack.com/legal/terms , /legal/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Strix (/power-local-llm/strix-review): Apache-2.0 command-line agents; PentAGI (/power-local-llm/pentagi-review): self-hosted web platform for authorised pentests in Docker | our own reviews | 2026-12-25
## 5. What our page adds
- Plain data-flow statement, platform and licence limits, authorised-use warning, and two same-segment alternatives. Site pricing page: Free plan and Enterprise (custom pricing); both list OpenHack CLI access | https://openhack.com/pricing | read 2026-12-25
- Version 2.1.1 published 2026-12-18; commits to main 2026-12-23/24 (Silk Compute provider, scan fixes).
