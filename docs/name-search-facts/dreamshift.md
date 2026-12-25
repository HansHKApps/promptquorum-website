# Dreamshift (read for /power-local-llm/dreamshift-review)

## 1. Not said up front
- Agents run Claude Code (or Codex) in bypass-permissions mode and change files and run commands as their Unix user without asking; normal chats are not sandboxed | https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md | read 2026-12-25
- The README says agents act with real logins, files and money and advises starting on a machine and accounts you can afford to lose | https://github.com/dreamshiftdev/dreamshift/blob/master/README.md | read 2026-12-25
- The server installer is a script run as root (`curl ... | sudo bash`) | https://dreamshift.dev/download | read 2026-12-25
## 2. Known problems
- The download page shows the iPhone and Android apps as "Coming soon" while the README links an App Store listing | https://dreamshift.dev/download | read 2026-12-25
## 3. Reasons for care
- Uses the Claude Agent SDK and Codex SDK, which have their own terms; not affiliated with Anthropic or OpenAI | README | read 2026-12-25
- Push notifications for the phone apps pass through a relay on Cloudflare (end-to-end encrypted per the policy); masked bug reports | https://dreamshift.dev/privacy | read 2026-12-25
- Repository created 2026-12-03 per GitHub; formerly named Taskdesk | GitHub API / README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Agent Zero: a minimal autonomous agent with coding ability (PromptQuorum directory record)
- Eigent: open-source workspace where one agent or a team works on files, browser and terminal (PromptQuorum directory record)
- Agenta: self-hostable agent workspace for teams (PromptQuorum directory record)
## 5. What our page adds
- Permission default, engine and local-model options and the account-terms note in one place.
