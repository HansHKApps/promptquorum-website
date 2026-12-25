# Keystone (read for /power-local-llm/keystone-review)

## 1. Not said up front
- Event descriptions are not included by default: "Descriptions need a vision model" (Ollama on a GPU, built-in OpenVINO on Intel, or a hosted API); search and detections work without one | https://keystone.armstr.ng/docs/features/event-descriptions/ | read 2026-12-25
- Find Anything searches in English by default; Dutch, French, German and Russian offline with a dictionary or Ollama translation; no other languages listed | https://keystone.armstr.ng/docs/features/languages/ | read 2026-12-25
- Keystone stays in Protect's Basic Understanding mode; Deep Understanding (Protect 7.4+) "is restricted to internal Ubiquiti accounts" (supportDeepMode false) | https://keystone.armstr.ng/docs/reference/architecture-and-security/ | read 2026-12-25
- Needs UniFi Protect 7.3 or later; tested on 7.3.74, 7.4.112, 7.4.114 | README | read 2026-12-25
- A hosted vision API (OpenAI, Anthropic, Gemini) is a provider option, so frames then leave your network | https://keystone.armstr.ng/docs/features/event-descriptions/ | read 2026-12-25
## 2. Known problems
- Unofficial: "not affiliated with or endorsed by Ubiquiti Inc."; it presents itself to Protect as an AI Key and AI Port at protocol level | README; architecture page | read 2026-12-25
- Face model weights (InsightFace) are licensed for non-commercial research only | README License section | read 2026-12-25
- Google Coral not supported; Docker Desktop and OrbStack cannot pass Protect's discovery on a Mac, use Homebrew | https://keystone.armstr.ng/docs/hardware/sizing/ ; /docs/install/macos/ | read 2026-12-25
- Descriptions take 2-5 s with a discrete GPU, about 25 s on an integrated one; recognized faces start in their own groups in Protect | home FAQ | read 2026-12-25
## 3. Reasons for care
- Face, plate and speech recognition are regulated in some places (Illinois biometric law, GDPR, recording-consent laws); site says review local rules | home FAQ | read 2026-12-25
- Release v0.1.15 published 2026-12-16 (no assets); commits to main 2026-12-24 | https://github.com/seeARMS/keystone/releases/tag/v0.1.15 | read 2026-12-25
- No privacy policy, terms or imprint page on the site; maker named as Colin Armstrong | keystone.armstr.ng | checked 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate (/power-local-llm/frigate-review): separate NVR with its own recordings; LLM Vision (/power-local-llm/llm-vision-review): Home Assistant integration; Scrypted (/power-local-llm/scrypted-review): bridges cameras (also named in the Keystone docs for Nest) | our own reviews | 2026-12-25
## 5. What our page adds
- Plain statement of what needs a vision model, the English-first search, the Basic Understanding limit, the unofficial status and the biometric-law note.
