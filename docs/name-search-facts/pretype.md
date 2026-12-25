# Pretype (read for /power-local-llm/pretype-review)

## 1. Not said up front
- A plain-text journal of every suggestion with text around the caret (up to 1,000 characters before, 192 after) is on by default; max 50 MB; a second file keeps fixes; switching it off deletes it. | https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md | read 2026-12-25
- On a Mac with 8 GB, suggestions start in Words mode (no model for suggestions). | https://github.com/nikiomori/Pretype | read 2026-12-25
- Japanese gets no inline suggestions; Chinese and Korean always pass a confidence gate; Arabic/Hebrew accuracy is low and they have no inline typo fix. | https://github.com/nikiomori/Pretype/blob/main/docs/models.md | read 2026-12-25

## 2. Known problems
- User report, open: the input field of the ChatGPT Mac app is not detected with VoiceOver off. | https://github.com/nikiomori/Pretype/issues/13 | read 2026-12-25

## 3. Reasons for care
- Requires the macOS Accessibility permission (the docs note a keylogger asks for the same one). | https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md | read 2026-12-25
- Optional hosted providers / ChatGPT sign-in send the text before the caret to the provider; off by default. | same | read 2026-12-25
- No imprint or operator address found (pretype.app/imprint and /privacy serve the home page). | https://pretype.app | read 2026-12-25

## 4. Alternatives (and when each is better)
- FluidVoice: free dictation when speaking beats typing. | /power-local-llm/fluidvoice-review
- VoiceInk: paid one-time-licence Mac dictation. | /power-local-llm/voiceink-review
- ThunderAI: email help inside Thunderbird. | /power-local-llm/thunderai-review

## 5. What our page adds
- Journal, permission and language limits together before install; comparison with narrower tools.
