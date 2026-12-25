# ChainForge (read for /power-local-llm/chainforge-review)

## 1. Not said up front
- The server can run Python code from flows and accepts only requests from its own page (localhost / 127.0.0.1 unless more names are allowed). | https://github.com/ianarawjo/ChainForge/blob/main/README.md | read 2026-12-25
- It has no login and should not be left running unattended (Mac launcher notes). | https://github.com/ianarawjo/ChainForge/blob/main/packager/README.md | read 2026-12-25
- Saved flows and settings are not encrypted by default; --secure turns it on; exported files are always unencrypted. | https://chainforge.ai/docs/security/ | read 2026-12-25
## 2. Known problems
- The home page still says local models are hosted via Dalai; the README says Ollama. | https://chainforge.ai and README | read 2026-12-25
- PyPI classifier says Alpha; the site says open beta. | https://pypi.org/project/chainforge/ | read 2026-12-25
## 3. Reasons for care
- Prompts sent to a cloud provider reach that provider. | README providers list | read 2026-12-25
- Web version share links: at most 10 flows, each under 5 MB. | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Kiln (evals with desktop app), Langfuse (tracing a live application), Langflow (visual app builder). | existing PromptQuorum tiles and reviews
## 5. What our page adds
- Access, code execution, key storage and version facts in one place, in 9 languages.

## Freshness
- PyPI 0.3.7.8 uploaded 2026-10-29; newest commits on main the same day. Latest GitHub release page v0.3.7 (2026-09-16). | https://pypi.org/project/chainforge/ | read 2026-12-25
## HQ
- No company, imprint or privacy page found (site, repo). No flag.
