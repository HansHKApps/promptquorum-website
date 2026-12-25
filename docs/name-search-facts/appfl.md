# APPFL (read for /power-local-llm/appfl-review)

## 1. Not said up front
- Minimal `pip install appfl` still installs torch, ray, wandb, boto3, Globus SDKs, opacus, proxystore | https://github.com/APPFL/APPFL/blob/main/setup.py | read 2026-12-25
- Sample config sets use_dp: False and use_ssl: False | https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml | read 2026-12-25
- use_ssl and use_authenticator default to False | https://appfl.ai/en/latest/users/communicator.html | read 2026-12-25
## 2. Known problems
- Open proposal to require Python 3.11+ (not decided) | https://github.com/APPFL/APPFL/issues/489 | read 2026-12-25
- Clients older than 1.12.0 cannot connect to a polling-mode server | https://appfl.ai/en/latest/changelog/index.html | read 2026-12-25
## 3. Reasons for care
- Only the latest version receives security updates | https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md | read 2026-12-25
- No independent security audit found (searched repository and docs) | https://github.com/APPFL/APPFL | read 2026-12-25
## 4. Alternatives (and when each is better)
- LLaMA-Factory, Unsloth, Kiln: when the data can sit on one machine | directory records | read 2026-12-25
## 5. What our page adds
- Sample defaults and dependency list in one place.
