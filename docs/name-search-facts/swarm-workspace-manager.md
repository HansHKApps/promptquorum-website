# Splay, formerly Swarm (read for /power-local-llm/swarm-workspace-manager-review)

## 1. Not said up front
- The website shows exe.dev VM sandboxing; the source archive of release v0.2.0 (the latest) has no sandbox code or `repo enable`; those commits are dated 2026-10-12 after the release | https://github.com/splay-sh/splay/releases/tag/v0.2.0 and https://github.com/splay-sh/splay/commits/main/sandbox | read 2026-12-25
- Pull request status and creation call the GitHub CLI `gh` | https://github.com/splay-sh/splay/blob/main/forges/github.rs | read 2026-12-25

## 2. Known problems
- macOS support is an open request (issue #37) | https://github.com/splay-sh/splay/issues/37 | read 2026-12-25
- Agent notifications are an open request (issue #50) | https://github.com/splay-sh/splay/issues/50 | read 2026-12-25

## 3. Reasons for care
- Linux x86-64 only, glibc 2.39+, GTK 4; installer is curl piped to sh (it checks a SHA-256) | https://splay.sh/install.sh | read 2026-12-25
- Agents run with your user account in git worktrees; a worktree is not a security boundary (our note) | https://github.com/splay-sh/splay/blob/main/README.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Orca, Emdash, Codeg | /power-local-llm/orca-review, emdash-review, codeg-review

## 5. What our page adds
- Website versus release check; platform and tool requirements.
