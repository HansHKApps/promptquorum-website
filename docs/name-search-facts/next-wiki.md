# next-wiki (read for /power-local-llm/next-wiki-review)

## 1. Not said up front
- docker-compose.yml falls back to an all-zero API_KEY_ENCRYPTION_KEY and database password "wiki"; .env is optional in the quick start | https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml | read 2026-12-25
- README names no local runtime; local models only via a custom OpenAI-compatible endpoint | README | read 2026-12-25
## 2. Known problems
- Early open-source release; interfaces may change (README status note) | README | read 2026-12-25
## 3. Reasons for care
- Web port 3000 is published on all interfaces by the Compose file; database only on 127.0.0.1 | docker-compose.yml | read 2026-12-25
- External AI providers receive what is sent to them | README | read 2026-12-25
- 6 GitHub stars, single maintainer | GitHub API | read 2026-12-25
## 4. Alternatives (and when each is better)
- Docmost, SiYuan, AFFiNE, PandaWiki: see our reviews
## 5. What our page adds
- Default-secret warning and local model limits up front
