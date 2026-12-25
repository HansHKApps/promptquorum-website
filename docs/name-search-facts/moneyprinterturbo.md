# MoneyPrinterTurbo (read for /power-local-llm/moneyprinterturbo-review)

## 1. Not said up front
- Default background songs include music from YouTube videos; users are told to delete them on copyright issues | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md | read 2026-12-25
- Background music type defaults to random | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/app/models/schema.py | read 2026-12-25
- Default LLM provider in the example config is a cloud one; upload_post_auto_upload is false | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml | read 2026-12-25

## 2. Known problems
- Issue 1907 (open) lists six CVEs affecting up to 1.2.6 and asks for advisories; maintainer replied they will be checked (user report plus maintainer reply) | https://github.com/harry0703/MoneyPrinterTurbo/issues/1907 | read 2026-12-25
- Issue 1874 (open) reports dependency advisories; PyJWT minimum raised, Rust desktop dependencies still being followed up | https://github.com/harry0703/MoneyPrinterTurbo/issues/1874 | read 2026-12-25

## 3. Reasons for care
- No privacy-policy page found; traffic not inspected
- Web UI can be exposed to the LAN with MPT_WEBUI_HOST=0.0.0.0 | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md | read 2026-12-25
- README carries many sponsored provider offers | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md | read 2026-12-25
- MIT licence | https://github.com/harry0703/MoneyPrinterTurbo/blob/main/LICENSE | read 2026-12-25

## 4. Alternatives (and when each is better)
- Short Video Factory: build from your own clips | /power-local-llm/short-video-factory-review | read 2026-12-25
- OpenShorts: cut long videos | /power-local-llm/openshorts-review | read 2026-12-25
- OpenMontage: agent-driven production | /power-local-llm/openmontage-review | read 2026-12-25
- OpenChatCut: timeline editing | /power-local-llm/openchatcut-review | read 2026-12-25

## 5. What our page adds
- Local and online parts listed side by side, music and CVE points, per-platform downloads

