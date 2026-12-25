# Memorix (read for /power-local-llm/memorix-review)

## 1. Not said up front
- Writing to the same topic key updates the record; use a new key to keep the old one | README "Topic updates" | read 2026-12-25
- Connected agents may send recalled text to their model provider | README "Configuration" | read 2026-12-25
- Setup writes plugins, MCP entries, guidance files and hooks into agent configuration | docs/SETUP.md | read 2026-12-25
## 2. Known problems
- Open issue 492 (2026-12-24): earlier text no longer in the database after topic updates | https://github.com/AVIDS2/memorix/issues/492 | read 2026-12-25
## 3. Reasons for care
- Do not store credentials in project memory | README | read 2026-12-25
- Docker compose uses an unauthenticated bind, port published on loopback only | docs/DOCKER.md | read 2026-12-25
- No privacy policy found on the website | https://mem.rglens.com | read 2026-12-25
## 4. Alternatives (and when each is better)
- Engram: MCP memory without its own model | /power-local-llm/engram-review
- Basic Memory: Markdown files you can edit | /power-local-llm/basic-memory-review
- agentmemory, claude-mem: hook-based capture, model-written notes | /power-local-llm/agentmemory-review , /power-local-llm/claude-mem-review
## 5. What our page adds
- Topic-overwrite, network-binding and data-flow notes in 9 languages.
