# Hippo Memory (read for /power-local-llm/hippo-memory-review)

## 1. Not said up front
- With ANTHROPIC_API_KEY set, hippo sleep sends memory text to Anthropic unless extraction is off | README "Zero model calls to store a memory" | read 2026-12-25
- hippo init adds hooks, a daily 6:15am job, imports agent notes and installs a ~480 MB embedder | README "What hippo init changes", llms-install.md | read 2026-12-25
## 2. Known problems
- Open issue 1629: some paths leave a shared copy of a removed memory in the global store | https://github.com/kitfunso/hippo-memory/issues/1629 | read 2026-12-25
## 3. Reasons for care
- hippo.db holds what you typed; leave it out of git | README | read 2026-12-25
- Removal needs several steps | README "Remove hippo" | read 2026-12-25
## 4. Alternatives (and when each is better)
- Engram: MCP memory without its own model | /power-local-llm/engram-review
- claude-mem: model-written session notes | /power-local-llm/claude-mem-review
- Basic Memory, agentmemory: Markdown files, hook capture | /power-local-llm/basic-memory-review , /power-local-llm/agentmemory-review
## 5. What our page adds
- Setup-change list and API-key data-flow notes in 9 languages.
