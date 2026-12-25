# MLflow (read for /power-local-llm/mlflow-review)

## 1. Not said up front
- mlflow server does not authenticate callers by default | https://github.com/mlflow/mlflow/blob/master/SECURITY.md | read 2026-12-25
- Open-source MLflow collects anonymized usage data by default since 3.2.0; opt out with MLFLOW_DISABLE_TELEMETRY or DO_NOT_TRACK | https://mlflow.org/docs/latest/community/usage-tracking/ | read 2026-12-25
- Outside Databricks the default judge model is an OpenAI model; ollama:/ models need no credentials | https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx | read 2026-12-25
## 2. Known problems
- GHSA-26p8-2jq9-3vq9, critical: RCE on unauthenticated servers, >=3.12.0rc0 <3.17.0, fixed 3.17.0 | https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9 | read 2026-12-25
- Latest release 3.19.0 (2026-12-21), Python 3.11+ required | https://github.com/mlflow/mlflow/releases/tag/v3.19.0 | read 2026-12-25
## 3. Reasons for care
- Security policy: anyone who can reach an unauthenticated server can read, change and delete its data; FileStore gets no security fixes | https://github.com/mlflow/mlflow/blob/master/SECURITY.md | read 2026-12-25
- Basic auth: no default admin password, at least 12 characters | https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Langfuse for LLM-only tracing and prompts; Agenta for shared agents; Torrix for spend caps; Kiln for a desktop eval app | https://www.promptquorum.com/directory | read 2026-12-25
## 5. What our page adds
- Puts the authentication, telemetry and judge-model defaults on the first screen | https://github.com/mlflow/mlflow/blob/master/SECURITY.md | read 2026-12-25
