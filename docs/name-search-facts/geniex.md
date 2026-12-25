# GenieX (read for /power-local-llm/geniex-review)

## 1. Not said up front
- Runs only on Qualcomm Snapdragon, no x86 or other ARM build | https://geniex.aihub.qualcomm.com/en/get-started/platforms | read 2026-12-25
- Windows installer is not yet code-signed; SmartScreen warns | https://geniex.aihub.qualcomm.com/en/resources/troubleshooting | read 2026-12-25
- Developer preview | https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex | read 2026-12-25
- QAIRT files are proprietary, not relicensed under BSD-3-Clause | https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md | read 2026-12-25

## 2. Known problems
- User report: response_format accepted but ignored | https://github.com/qualcomm/GenieX/issues/1767 | read 2026-12-25
- Old NPU/GPU drivers cause backend failures | https://geniex.aihub.qualcomm.com/en/resources/troubleshooting | read 2026-12-25

## 3. Reasons for care
- Open licensing question on redistributing bundled QNN/QAIRT libraries | https://github.com/qualcomm/GenieX/issues/1735 | read 2026-12-25
- Use also subject to Qualcomm Terms of Use | https://github.com/qualcomm/GenieX (README) | read 2026-12-25
- We found no telemetry statement in README or the docs pages read | same sources | read 2026-12-25

## 4. Alternatives (and when each is better)
- Lemonade (AMD hardware), Foundry Local (SDK across Windows/Mac/Android), Ollama (no chip tie) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Chip list, unsigned installer and licence split in one place, with alternatives.
