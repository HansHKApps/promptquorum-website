# Discourse AI (read for /power-local-llm/discourse-ai-review)

## 1. Not said up front
- The provider list adds "ollama" only outside production | https://github.com/discourse/discourse/blob/main/plugins/discourse-ai/lib/completions/llm.rb | read 2026-12-25
- Requests to private network addresses are filtered unless the host is in allowed_internal_hosts (code reading, untested) | https://github.com/discourse/discourse/blob/main/lib/final_destination/ssrf_detector.rb | read 2026-12-25
- Semantic search needs a separate embedding model | https://meta.discourse.org/t/self-hosting-an-opensource-llm-for-discourseai/290923 | read 2026-12-25

## 2. Known problems
- Requests time out after 6 minutes on slow models | https://meta.discourse.org/t/self-hosting-an-opensource-llm-for-discourseai/290923 | read 2026-12-25

## 3. Reasons for care
- A cloud provider receives the posts a feature sends | https://www.discourse.org/ai | read 2026-12-25
- The old discourse/discourse-ai repository is archived; the plugin is in core | https://meta.discourse.org/t/discourse-ai/259214 | read 2026-12-25

## 4. Alternatives (and when each is better)
- Mattermost Agents: AI agents inside team chat | /power-local-llm/mattermost-agents-review | read 2026-12-25
- Chatwoot: customer support desk | /power-local-llm/chatwoot-review | read 2026-12-25
- ChatterMate: support chat widget | /power-local-llm/chattermate-review | read 2026-12-25

## 5. What our page adds
- Which provider to pick for a local server, and why there is no Ollama entry on a live forum.
