# SkillSpector (read for /power-local-llm/skillspector-review)

## 1. Not said up front
- A scan requests LLM analysis by default; with SKILLSPECTOR_PROVIDER unset the provider is NVIDIA Build, and OPENAI_API_KEY is a fallback | https://github.com/NVIDIA/SkillSpector#llm-analysis | read 2026-12-25
- Static mode (--no-llm) still sends dependency names and versions to OSV.dev unless SKILLSPECTOR_OSV_DB_PATH is set | https://github.com/NVIDIA/SkillSpector#offline-osv-snapshots | read 2026-12-25
- A complete scan can score 20 and report SAFE while an active HIGH finding is listed | https://github.com/NVIDIA/SkillSpector#readme | read 2026-12-25

## 2. Known problems
- Installation can fail on Python 3.14 and 3.15 because of missing yara wheels | https://github.com/NVIDIA/SkillSpector/issues/1008 | read 2026-12-25
- Windows Application Control can block two compiled modules; WSL or Docker suggested | https://github.com/NVIDIA/SkillSpector#windows-application-control-wdac | read 2026-12-25

## 3. Reasons for care
- Not a sandbox; skill code is never executed, runtime-only behaviour is not seen | https://github.com/NVIDIA/SkillSpector#readme | read 2026-12-25
- Non-English patterns, text in images and encrypted or compiled code can be missed | https://github.com/NVIDIA/SkillSpector#readme | read 2026-12-25
- The MCP server's HTTP transport has no authentication | https://github.com/NVIDIA/SkillSpector#readme | read 2026-12-25

## 4. Alternatives (and when each is better)
- garak: when you want to test a running model or app | /power-local-llm/garak-review | read 2026-12-25
- LLM-FW: when you want to screen live API requests | /power-local-llm/llm-fw-review | read 2026-12-25
- ToolHive: when you want to run MCP servers in containers | /power-local-llm/toolhive-review | read 2026-12-25

## 5. What our page adds
- Where a default scan sends files, and the two settings that keep analysis local.
