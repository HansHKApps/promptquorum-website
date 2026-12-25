# Vexa (read for /power-local-llm/vexa-review)

## 1. Not said up front
- Self-hosting the control plane does not by itself make it zero-egress: the quickstart hands out a hosted speech-to-text token | https://docs.vexa.ai/architecture/evaluation | read 2026-12-25
- Hosted service sends meeting audio to Cloudflare Workers AI; data stored in the US; recording on by default | https://vexa.ai/legal/privacy | read 2026-12-25
## 2. Known problems
- At-rest encryption planned, not shipped; no external audit or published penetration test | https://vexa.ai/security | read 2026-12-25
- arm64 images published best-effort, Apple Silicon treated as experimental | https://docs.vexa.ai/deployment | read 2026-12-25
## 3. Reasons for care
- No consent or notice feature | https://vexa.ai/security | read 2026-12-25
- Agent containers have unrestricted outbound network access unless restricted | https://docs.vexa.ai/security-compliance | read 2026-12-25
## 4. Alternatives (and when each is better)
- Meetily (desktop, local), Anarlog (bot-free notepad), TranscriptionSuite (local speech-to-text) | PromptQuorum directory records | read 2026-12-25
## 5. What our page adds
- Where the audio goes, consent and security gaps in one place; comparison with three reviewed alternatives
