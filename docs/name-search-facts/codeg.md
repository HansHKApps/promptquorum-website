# Codeg (read for /power-local-llm/codeg-review)

## 1. Not said up front
- Codeg has no model of its own; you need at least one agent CLI installed, npx-based ones expect Node.js | https://docs.codeg.app/getting-started/installation | read 2026-12-25
- When an agent runs, its CLI calls the configured model provider with the prompt and context | https://docs.codeg.app/reference/privacy | read 2026-12-25
- The source lists Ollama and LM Studio as provider options for the Cline agent; the user docs read do not describe a local-model setup | https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx | read 2026-12-25

## 2. Known problems
- Windows installer has no Authenticode certificate (SmartScreen "unknown publisher") | https://docs.codeg.app/getting-started/installation | read 2026-12-25
- User reports of antivirus detections from 0.41.2 on; maintainer checked 0.41.2, found no sign of tampering, could not reproduce; issue open, further reports later | https://github.com/spacering-net/codeg/issues/1070 | read 2026-12-25

## 3. Reasons for care
- Model provider keys and agent environment variables are stored unencrypted in the local SQLite database; deleting a conversation hides it | https://docs.codeg.app/reference/privacy | read 2026-12-25
- Direct access listens on all interfaces by default once turned on, plain HTTP | https://docs.codeg.app/reference/privacy | read 2026-12-25
- Browser tool group is off per agent; default sharing level is "Read and act" | https://docs.codeg.app/reference/privacy | read 2026-12-25
- Computer use is a preview, off by default | https://docs.codeg.app/guide/computer-use | read 2026-12-25
- Maker states no analytics or telemetry; software update checks about every two hours while open | https://docs.codeg.app/reference/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Emdash: agent CLIs in parallel worktrees, local or SSH | https://emdash.com/classic | from the directory tile, read 2026-12-23
- opcode: GUI for Claude Code only | https://github.com/winfunc/opcode | tile, read 2026-12-23
- Orca: parallel worktrees with iOS/Android companions | https://github.com/stablyai/orca | tile, read 2026-12-12
- Multica: assign and review agent tasks in a workspace | https://github.com/multica-ai/multica | tile, read 2026-12-12

## 5. What our page adds
- One place for requirements (agent CLI and provider account), data flow, unsigned installer, antivirus reports and alternatives.

Not found: company address, imprint or governing law (spacering.net privacy and terms read; docs.codeg.app has no legal pages); stated RAM requirement.
