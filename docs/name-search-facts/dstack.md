# dstack (read for /power-local-llm/dstack-review)

## 1. Not said up front
- With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints. | https://github.com/dstackai/dstack | read 2027-01-02
## 2. Known problems
- None collected from issue reports in this pass; not searched exhaustively.
## 3. Reasons for care
- Hosts: the [fleet documentation](https://dstack.ai/docs/concepts/fleets) asks for Linux with systemd, Docker, passwordless sudo and installed GPU drivers. | read 2027-01-02
- NVIDIA drivers must be recent enough; the documentation lists the required CUDA versions per card type. | read 2027-01-02
- The server prints an admin token at first start; treat it like a root password. | read 2027-01-02
- State is kept in SQLite under `~/.dstack/server`; the maker recommends Postgres for production. | read 2027-01-02
- Agent skills let AI assistants create fleets and submit jobs on your behalf, so limit what they may spend. | read 2027-01-02
## 4. Alternatives (and when each is better)
- GPUStack: Cluster manager focused on model serving
- LLMKube: Runs models as Kubernetes resources
- exo: Splits one model across devices
## 5. What our page adds
- Data flow, requirements and limits from the sources, in nine languages.

Sources: https://github.com/dstackai/dstack https://github.com/dstackai/dstack/releases/tag/0.22.14 https://dstack.ai/docs/concepts/fleets https://dstack.ai/docs/concepts/services https://dstack.ai/docs/guides/server-deployment https://dstack.ai/imprint
