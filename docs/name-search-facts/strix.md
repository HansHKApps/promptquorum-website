# Strix (read for /power-local-llm/strix-review)

## 1. Not said up front
- Docs: most local models, especially under 70B, struggle; under about 30B far more broken tool calls | https://github.com/usestrix/strix/blob/main/docs/llm-providers/local.mdx | read 2026-12-25
- Telemetry (PostHog, Scarf) on unless STRIX_TELEMETRY=0 | https://github.com/usestrix/strix/blob/main/strix/telemetry/README.md | read 2026-12-25
- Deep scan mode is the default and takes 1-4 hours | https://github.com/usestrix/strix/blob/main/docs/usage/scan-modes.mdx | read 2026-12-25
- Viewer asks for a verified email for past runs and emailed reports | https://github.com/usestrix/strix/blob/main/docs/usage/viewer.mdx | read 2026-12-25

## 2. Known problems
- User report, open when read: local llama3.3:70b scan ended with no filed findings | https://github.com/usestrix/strix/issues/1439 | read 2026-12-25
- Python package classified "Development Status :: 3 - Alpha" | https://github.com/usestrix/strix/blob/main/pyproject.toml | read 2026-12-25

## 3. Reasons for care
- Authorised use only (own systems or explicit written permission) | https://github.com/usestrix/strix | read 2026-12-25
- With a hosted model, prompts go to that provider; cloud platform has its own data terms | https://www.strix.ai/privacy-policy | read 2026-12-25

## 4. Alternatives (and when each is better)
- PentAGI: self-hosted web platform | https://github.com/vxcontrol/pentagi | read 2026-12-25
- garak: when the target is a language model | https://github.com/NVIDIA/garak | read 2026-12-25 (from the existing garak review)

## 5. What our page adds
- The local-model warning, telemetry switch and authorisation rule together in 9 languages.
