# Fed-BioMed (read for /power-local-llm/fed-biomed-review)

## 1. Not said up front
- A pip-installed node has training_plan_approval False, federated analytics and preprocessing True, minimum_samples 0; the Docker image is restrictive | https://docs.fedbiomed.org/latest/user-guide/nodes/configuring-nodes/ | read 2026-12-25
- Mutual TLS is off by default and called mandatory for deployment | https://docs.fedbiomed.org/latest/user-guide/deployment/security-model/ | read 2026-12-25
## 2. Known problems
- Advisory GHSA-86g6-36qm-vx82 (low), fixed in 6.5.1 | https://github.com/fedbiomed/fedbiomed/security/advisories/GHSA-86g6-36qm-vx82 | read 2026-12-25
- Windows via WSL2 not fully tested | https://docs.fedbiomed.org/latest/getting-started/installation/ | read 2026-12-25
## 3. Reasons for care
- Security model names inference/reconstruction attacks on model updates | security-model page | read 2026-12-25
- GDPR compliance depends on deployment, not the software alone | https://fedbiomed.org/faq/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- APPFL (federated learning library). SLEAP (local training, not federated) | existing PromptQuorum reviews
## 5. What our page adds
- The two default sets and what to change before real data.
