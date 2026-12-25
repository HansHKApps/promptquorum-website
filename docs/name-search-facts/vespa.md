# Vespa (read for /power-local-llm/vespa-review)

## 1. Not said up front
- Self-hosted container allows unauthenticated writes and reads by default; internode traffic is unencrypted by default | https://docs.vespa.ai/en/security/securing-your-vespa-installation.html | read 2026-12-25
- Open Source is described as monthly snapshot builds, no hardened image, no SLA, community support | https://vespa.ai/pricing/ | read 2026-12-25
- Basic Docker examples keep data inside the container | https://docs.vespa.ai/en/operations/self-managed/docker-containers.html | read 2026-12-25
## 2. Known problems
- 8.797.12 is the last release with AlmaLinux 8 as default Docker image | https://blog.vespa.ai/ (headline read on vespa.ai) | read 2026-12-25
- Release page (Monday to Thursday releases) and pricing page (monthly snapshots for Open Source) describe cadence differently | https://docs.vespa.ai/en/learn/releases.html , https://vespa.ai/pricing/ | read 2026-12-25
## 3. Reasons for care
- No application-level encryption of document stores or indexes | security guide above | read 2026-12-25
- Local LLM support is marked Beta | https://docs.vespa.ai/en/rag/local-llms.html | read 2026-12-25
## 4. Alternatives (and when each is better)
- Qdrant, Weaviate, Milvus when a vector database alone is enough | the PromptQuorum reviews and their tiles | read 2026-12-25
## 5. What our page adds
- Security default, edition/update terms and laptop requirements in one place, in 9 languages
