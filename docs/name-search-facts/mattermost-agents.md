# Mattermost Agents (read for /power-local-llm/mattermost-agents-review)

## 1. Not said up front
- Without a license: 1 agent, 1 LLM service, no @mention in channels, no summaries, read-only built-in tools. | https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements | read 2026-12-25
- Needs Mattermost Server 12.0.0 or later. | https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0 | read 2026-12-25
- Dictation is experimental, Enterprise only, and streams audio to OpenAI or Azure OpenAI. | https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md | read 2026-12-25
## 2. Known problems
- None recorded from user reports in this run (issue tracker not reviewed).
## 3. Reasons for care
- People with read and write access to Agents settings can route user messages, including private ones, to a service they control. | docs/admin_guide.md | read 2026-12-25
- Self-hosted Mattermost products send limited telemetry. | https://mattermost.com/privacy-policy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- LangBot: bots for existing chat apps. | /power-local-llm/langbot-review
- Onyx: company search with chat. | /power-local-llm/onyx-review
- Open WebUI: web chat for local models. | /local-llms/open-webui-review
## 5. What our page adds
- License limits, local-model settings and data flow in one place.
