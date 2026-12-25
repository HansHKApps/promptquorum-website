# Open Assistant (read for /power-local-llm/open-assistant-review)

Product: github.com/open-assistant-org/open-assistant (not LAION-AI/Open-Assistant, whose last push was 2024-08-17).

## 1. Not said up front
- Settings and browser APIs have no authentication of their own; keep it off the open internet | https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md | read 2026-12-25
- install.sh requires an API key for every provider choice, including "custom" | https://github.com/open-assistant-org/open-assistant/blob/main/install.sh | read 2026-12-25
## 2. Known problems
- WhatsApp bridge is unofficial (whatsapp-web.js); accounts may be blocked | .../docs/integrations/whatsapp.md | read 2026-12-25
- Package classifier "Development Status :: 3 - Alpha" | .../pyproject.toml | read 2026-12-25
## 3. Reasons for care
- Licence BUSL-1.1: personal non-commercial, research, educational use only | .../LICENSE | read 2026-12-25
- Connected Google data may be sent to the chosen LLM provider | https://open-assistant.org/privacy-policy | read 2026-12-25
- Voice notes are transcribed via the Whisper API (OpenAI key or compatible endpoint) | .../docs/integrations/whisper.md | read 2026-12-25
## 4. Alternatives (and when each is better)
- Leon AI (MIT), Khoj (notes/documents), Odysseus (chat/research workspace) | PromptQuorum reviews
## 5. What our page adds
- Protection and licence checks before install; local-model setup notes.
