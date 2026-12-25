# Agno (read for /power-local-llm/agno-review)

## 1. Not said up front
- Connecting the control plane to one live AgentOS deployment is the Pro plan, $150/month; free plan covers the local control plane | https://www.agno.com/pricing | read 2026-12-25
- Starter Docker template needs an OpenAI API key by default | https://github.com/agno-agi/agentos-docker | read 2026-12-25
- A telemetry event is sent per agent; AGNO_TELEMETRY=false disables it | https://github.com/agno-agi/agno#telemetry | read 2026-12-25
## 2. Known problems
- Open user report: Ollama adapter drops answers containing literal think tags | https://github.com/agno-agi/agno/issues/12421 | read 2026-12-25
- Open user report: Ollama structured output dropped when streaming | https://github.com/agno-agi/agno/issues/9262 | read 2026-12-25
## 3. Reasons for care
- With OLLAMA_API_KEY set the host defaults to Ollama Cloud | https://docs.agno.com/models/providers/local/ollama/overview | read 2026-12-25
- Advisories: eval code execution fixed in 2.3.24; ClickHouse SQL injection fixed in 2.8.5 | https://github.com/agno-agi/agno/security/advisories | read 2026-12-25
- Privacy policy of Agno Inc. lists PostHog session replays for its web services | https://os.agno.com/legal/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- CrewAI (role-based crews), Pydantic AI (typed agents), LangGraph (stateful graphs) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- Cost, telemetry, advisories and local-model notes in one place.
