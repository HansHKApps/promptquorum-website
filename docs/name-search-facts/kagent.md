# kagent (read for /power-local-llm/kagent-review)

## 1. Not said up front
- kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster. | https://kagent.dev | read 2027-01-02
## 2. Known problems
- None collected from issue reports in this pass; not searched exhaustively.
## 3. Reasons for care
- Cluster: the [installation guide](https://kagent.dev/docs/kagent/1.x/setup/installation/) asks for Kubernetes 1.37 or later, plus kubectl and Helm 3. | read 2027-01-02
- Upgrading: 1.0 and later cannot upgrade a 0.10.x installation in place. | read 2027-01-02
- Provider: `kagent install` uses OpenAI unless you choose another one. | read 2027-01-02
- Models: with [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), pick a model that supports function calling, otherwise tools fail. | read 2027-01-02
- Agents can act on your cluster, so grant them only the permissions they need and keep approvals on for changes. | read 2027-01-02
## 4. Alternatives (and when each is better)
- HolmesGPT: Agent that investigates cluster incidents
- CrewAI: Python framework for agent teams
- AutoGen: Multi-agent programming framework
## 5. What our page adds
- Data flow, requirements and limits from the sources, in nine languages.

Sources: https://github.com/kagent-dev/kagent https://github.com/kagent-dev/kagent/releases/tag/v1.1.1 https://kagent.dev/docs/kagent/1.x/setup/installation/ https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/ https://kagent.dev
