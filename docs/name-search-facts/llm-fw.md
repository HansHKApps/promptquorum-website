# llm-fw (read for /power-local-llm/llm-fw-review)

## 1. Not said up front
- The 100% / 0% corpus was authored and tuned alongside the detectors | https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md | read 2026-12-25
- Default stages: 60.0% on jailbreak-classification, 28.3% on multilingual-injections (ruleset 2026.11.60, 2026-11-11) | same | read 2026-12-25
- Local CA has no name constraints | https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md | read 2026-12-25
## 2. Known problems
- Unreachable judge skipped; unreadable images forwarded by default | .../docs/guides/configuration.md | read 2026-12-25
- Product page says commercial licences are not being sold at the moment while listing tiers from €450 | https://deversity.se/llmfw/ | read 2026-12-25
## 3. Reasons for care
- PolyForm Noncommercial 1.0.0 | .../LICENSE.md | read 2026-12-25
- Setup changes trust store, env variables, IDE settings, optional sinkhole | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Plano, LiteLLM, ClawRouter (gateways/routers, not injection firewalls) | PromptQuorum reviews
## 5. What our page adds
- Detection limits, certificate and licence checks before install.
