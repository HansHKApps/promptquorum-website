# Observer AI (read for /power-local-llm/observer-ai-review)

## 1. Not said up front
- Free tier: SMS, WhatsApp, voice calls 5 each per day, shared $0.50 monthly notification budget | https://observer-ai.com/terms | read 2026-12-25
- Email alerts go to the address on the Observer account, so need sign-in | app.observer-ai.com bundle | read 2026-12-25
- Web app code lists Observer Pro at $20/month after a 7-day trial (another branch shows $22.99) | app.observer-ai.com bundle | read 2026-12-25
## 2. Known problems
- Linux builds require glibc 2.39 per install script | https://observer-ai.com/install.sh | read 2026-12-25
- We found no open issues in the repository issue list at the time of reading | https://github.com/Roy3838/Observer/issues | read 2026-12-25
## 3. Reasons for care
- Cloud inference sends prompts and sensor data to Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai, OpenRouter; cached up to 24 h; Datadog analytics | https://observer-ai.com/privacy | read 2026-12-25
- Terms forbid monitoring people without consent; governing law United States | https://observer-ai.com/terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- Screenpipe: searchable screen record. OpenClaw: agent that acts. n8n: workflows.
## 5. What our page adds
- Alert limits, account needs, data routes, comparison.
- Privacy policy's zero-data route requires compiling from source plus local model server and Discord webhooks | https://observer-ai.com/privacy | read 2026-12-25
