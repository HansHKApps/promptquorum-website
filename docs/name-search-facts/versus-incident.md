# Versus Incident (read for /power-local-llm/versus-incident-review)

## 1. Not said up front
- Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis. | https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md | read 2027-01-02
## 2. Known problems
- None collected from issue reports in this pass; not searched exhaustively.
## 3. Reasons for care
- Access: the [Kubernetes guide](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md) says the read-only identity can also read ConfigMaps, Pod environment values and logs across the cluster. | read 2027-01-02
- Default model: the [configuration](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) sets OpenAI as provider; set Ollama or your own address to keep analysis local. | read 2027-01-02
- Redaction: on by default, but IP addresses are only masked if you turn that on, according to the [redaction page](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md). | read 2027-01-02
- Webhooks: configure the optional token for senders before exposing the service. | read 2027-01-02
- Enterprise: check whether the sources you need are in the free edition. | read 2027-01-02
## 4. Alternatives (and when each is better)
- HolmesGPT: Investigates incidents on request or alert
- kagent: Framework to build your own agents
## 5. What our page adds
- Data flow, requirements and limits from the sources, in nine languages.

Sources: https://github.com/VersusControl/versus-incident https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39 https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml https://versusincident.com
