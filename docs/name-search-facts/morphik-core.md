# Morphik Core (read for /power-local-llm/morphik-core-review)

## 1. Not said up front
- Telemetry is enabled by default; JSONL files of operation name, status, duration and token counts are periodically uploaded to logs.morphik.ai; TELEMETRY=false disables it | https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md | read 2026-12-25
- Licence is BSL 1.1, production use free only under US$2000 gross revenue per month attributable to that use | https://github.com/morphik-org/morphik-core/blob/main/LICENSE | read 2026-12-25
- ee/ folder carries a separate Morphik Enterprise licence | https://github.com/morphik-org/morphik-core/blob/main/ee/LICENSE | read 2026-12-25
- First OCR run downloads model files from www.modelscope.cn | https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md | read 2026-12-25
## 2. Known problems
- Project notes: installers before 4 September 2026 (PR #435) made a stop script that ran down --volumes and deleted the database | DOCKER.md | read 2026-12-25
- README: self-hosted deployments get no full support | README | read 2026-12-25
## 3. Reasons for care
- Installer enables authentication bypass when no LOCAL_URI_PASSWORD is entered | https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh | read 2026-12-25
- Compose file publishes port 8000 without a host address | https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml | read 2026-12-25
## 4. Alternatives (and when each is better)
- RAGFlow (Apache-2.0, document understanding with citations), OpenRAG (Apache-2.0, visual builder), Onyx (MIT core, enterprise search) | PromptQuorum directory records | read 2026-12-25
## 5. What our page adds
- Telemetry, authentication, licence and data-loss notes in one place; comparison with three reviewed alternatives
