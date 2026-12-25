# Cog (read for /power-local-llm/cog-review)

## 1. Not said up front
- The CLI checks update.cog.run for new releases, sending version, commit, OS and CPU architecture; COG_NO_UPDATE_CHECK disables it | https://github.com/replicate/cog/blob/main/pkg/update/update.go | read 2026-12-25
- README `docker run -p 5000:5000` names no host address; Docker then publishes on all host addresses (cog serve uses 127.0.0.1) | https://docs.docker.com/engine/network/port-publishing/ and https://cog.run/deploy/ | read 2026-12-25
## 2. Known problems
- Nothing found in the pages read beyond the above; this is not a claim that there are none.
## 3. Reasons for care
- Docker required; Windows only through WSL 2 | README | read 2026-12-25
- HTTP and deployment pages read describe no login or API key for the model server | https://cog.run/deploy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenLLM, KServe, RamaLama | PromptQuorum tiles | read 2026-12-25
## 5. What our page adds
- Update request and both port behaviours in one place, in 9 languages
