# DB-GPT (read for /power-local-llm/db-gpt-review)

## 1. Not said up front
- No user login, authentication or authorization is integrated, stated as intentional | https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md | read 2026-12-25
- Installer profiles are built around cloud API keys; local models need their own config | scripts/install/install.sh, configs/ | read 2026-12-25
## 2. Known problems
- A data source catalogue entry is not proof of a working connection; drivers and credentials needed | README | read 2026-12-25
## 3. Reasons for care
- Ollama example config binds 0.0.0.0:5670 with placeholder encrypt_key | configs/dbgpt-proxy-ollama.toml | read 2026-12-25
- Local execution is not container isolation | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Wren AI (semantic layer), Chat2DB (SQL client), Dux (desktop app for data files)
## 5. What our page adds
- Access-control point and local-model route together
