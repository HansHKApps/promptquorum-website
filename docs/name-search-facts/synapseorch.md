# SynapseOrch (read for /power-local-llm/synapseorch-review)

## 1. Not said up front
- Every agent answers as a model on an OpenAI-compatible endpoint | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
- The installer finds Ollama; building with Synapse AI on a small local model does not work well yet | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
- A hosted version, SynapseOrch Cloud, is sold; it runs in the United States | https://synapseorch.com/privacy/ | read 2027-01-02
## 2. Known problems
- Small local models and the builder assistant (maker's own note) | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
## 3. Reasons for care
- The README's Docker command publishes port 3000 on all interfaces and mounts the Docker socket | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
- Login has to be turned on for anything reachable beyond your own machine | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
- `synapse uninstall` removes ~/.synapse including upgrade backups unless `--keep-data` | https://github.com/synapseorch-ai/synapse-ai | read 2027-01-02
## 4. Alternatives (and when each is better)
- n8n: far more ready-made integrations (the maker says so itself); Activepieces; Dagu for YAML pipelines
## 5. What our page adds
- Local-only limits, Docker exposure and cloud/self-hosted difference in one place
