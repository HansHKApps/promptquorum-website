# OpenAdapt (read for /power-local-llm/openadapt-review)

## 1. Not said up front
- Desktop 0.35.6: Windows installers have no publisher signature; macOS files are ad hoc signed, not notarized; Linux has a GitHub attestation | https://docs.openadapt.ai/how-to/desktop/ | read 2026-12-25
- Code signing policy plans signing for future Windows releases; macOS not covered | https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md | read 2026-12-25
- `flow replay` performs every recorded action, including real saves, without approval | https://github.com/OpenAdaptAI/OpenAdapt#readme | read 2026-12-25

## 2. Known problems
- VERIFIED covers only configured record checks; one OpenEMR program armed 4 to 7 of 12 clicks; new app version needs new qualification | https://docs.openadapt.ai/explanation/limits/ | read 2026-12-25
- Open issue: quickstart fails on minimal Ubuntu 22.04 (library check), issue 2998; not used in the article, not reproduced by us | https://github.com/OpenAdaptAI/OpenAdapt/issues/2998 | read 2026-12-25

## 3. Reasons for care
- Recordings and reports keep record identifiers; masking needs an extra package and setting | https://docs.openadapt.ai/security/data-handling/ | read 2026-12-25
- Operator MLDSAI Inc., Toronto; website uses analytics tools | https://openadapt.ai/privacy-policy | read 2026-12-25
- Self-serve hosted plans exclude regulated data; governing law Ontario | https://openadapt.ai/terms-of-service | read 2026-12-25
- HIPAA / SOC 2 work in progress | https://docs.openadapt.ai/security/ | read 2026-12-25
- Engine MIT | https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE | read 2026-12-25
- Cloud prices: from $0.05 per run, $79 and $499 per month, managed from $2,000 per month | https://openadapt.ai/pricing | read 2026-12-25

## 4. Alternatives (and when each is better)
- Browser Use: model drives the browser at run time | /power-local-llm/browser-use-review (tile facts)
- Open Interpreter: terminal coding agent | /power-local-llm/open-interpreter-review (tile facts)
- Local Operator: general desktop and CLI agent | /power-local-llm/local-operator-review (tile facts)

## 5. What our page adds
- Signing status, check limits and the free-engine / paid-cloud split in one place.
