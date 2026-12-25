# Pathrule (read for /power-local-llm/pathrule-review)

## 1. Not said up front
- CLI setup adds hooks for Claude Code and Codex; README lists Cursor, Copilot, Windsurf as MCP on request; the separate Cursor plugin also ships hooks (plugins/cursor/hooks/hooks.json) | https://github.com/pathrule/pathrule | read 2026-12-25
- In Cloud mode about the first 1,000 characters of a prompt are sent for ranking; up to 20 typed prompts at a time may go to a Workers AI model | https://www.pathrule.io/privacy-policy | read 2026-12-25

## 2. Known problems
- We found no documented setup with a locally hosted model (README, security page) | https://github.com/pathrule/pathrule | read 2026-12-25
- Open-source 1.0 announced 2026-10-17 | https://www.pathrule.io/changelog | read 2026-12-25

## 3. Reasons for care
- Setup writes an MCP entry, hooks and rule files; CLAUDE.md / AGENTS.md left unchanged | https://github.com/pathrule/pathrule | read 2026-12-25
- Cloud storage on Cloudflare; Anthropic names topics | https://www.pathrule.io/security | read 2026-12-25

## 4. Alternatives (and when each is better)
- Claude-Mem: notes written from sessions | /power-local-llm/claude-mem-review
- LongMemory: self-hosted store for several tools | /power-local-llm/longmemory-review
- Memmy: desktop agent with memory from chats | /power-local-llm/memmy-agent-review

## 5. What our page adds
- Local versus cloud data flow, per-agent delivery difference and prices in one place.
