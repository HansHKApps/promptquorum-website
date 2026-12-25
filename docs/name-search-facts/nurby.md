# Nurby (read for /power-local-llm/nurby-review)

## 1. Not said up front
- The website Terms (updated 9/17/2026) grant "a limited, non-exclusive, non-transferable, and revocable license ... for your personal, non-commercial use" and bar modifying, copying or distributing the software, while the repository licence is AGPL-3.0 | https://nurby.ai/terms and https://github.com/eshpelin/nurby/blob/main/LICENSE | read 2026-12-25
- The Terms mention subscription fees; the README says no paid tier and nothing paywalled | https://nurby.ai/terms and https://github.com/eshpelin/nurby#faq | read 2026-12-25
- The Privacy Policy says creating an account collects an email address; the README says a first-run wizard signs you in as a provisional owner with no account wall | https://nurby.ai/privacy and https://github.com/eshpelin/nurby#step-6-open-nurby | read 2026-12-25
- Requires Docker; first build takes 5 to 20 minutes; about 4 GB free RAM for a small setup; a vision model is optional | https://github.com/eshpelin/nurby#requirements | read 2026-12-25
- Docker Desktop on a Mac cannot reach the Apple GPU, so the bundled Ollama container runs on the CPU and a vision model can take tens of seconds per frame; the README recommends running Ollama natively and binding it to all network interfaces | https://github.com/eshpelin/nurby#faster-local-ai-on-a-mac-native-ollama-with-the-gpu | read 2026-12-25
- The site's features page says a 200B-parameter local vision model needs serious hardware and that cloud providers work out of the box without a GPU | https://nurby.ai/features | read 2026-12-25
## 2. Known problems
- No GitHub release or tag; VERSION file says 0.1.0 | https://github.com/eshpelin/nurby/blob/main/VERSION | read 2026-12-25
- The README says the mobile screenshots show design direction, not the literal layout | https://github.com/eshpelin/nurby#mobile-app-the-same-brain-in-your-pocket | read 2026-12-25
## 3. Reasons for care
- Faces, license plates and people are recognized and stored in Postgres (pgvector); the Terms put compliance with monitoring and privacy laws and consent on the user | https://nurby.ai/terms | read 2026-12-25
- Cloud vision providers (OpenAI, Anthropic, Gemini) are opt-in per camera or rule and then receive frames | https://github.com/eshpelin/nurby/blob/main/llms.txt | read 2026-12-25
- No company, address or country is stated in the Privacy Policy, the Terms or the repository | https://nurby.ai/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate, Scrypted, Viseron, LLM Vision (our own tile data)
## 5. What our page adds
- The licence and terms mismatch and the hardware reality of the local vision model in one place
