# Captain Memo (read for /power-local-llm/captain-memo-review)

## 1. Not said up front
- With no summarizer set, a Claude Code login is used (claude-oauth); headless install without flags picks hosted Voyage AI and the first logged-in summarizer | https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md | read 2026-12-25
- Installer edits other AI tools' settings, pre-approves its tools, adds an opencode agent that runs without asking; uninstall does not undo this | same | read 2026-12-25
- Needs Bun 1.1.14+, brew sqlite on macOS; local embedder sidecar not offered on macOS | https://github.com/kalinbogatzevski/captain-memo#readme | read 2026-12-25

## 2. Known problems
- Open issue #14: a hook force-restarting a healthy worker (user report; 1.0.1 notes a busy worker is no longer restarted) | https://github.com/kalinbogatzevski/captain-memo/issues/14 | read 2026-12-25
- macOS process lookup for work-board blocking built but not run on a Mac (README) | README | read 2026-12-25

## 3. Reasons for care
- Reads prompts, tool calls, other agents' session files and memory files; hosted embedder text not redacted by default | PRIVACY.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Claude-Mem (one-command plugin), LongMemory (self-hosted store), SpecStory (Markdown session files) | PromptQuorum tiles

## 5. What our page adds
- Plain statement of which defaults send data and how to keep it local.
