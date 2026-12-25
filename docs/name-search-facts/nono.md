# nono (read for /power-local-llm/nono-review)

## 1. Not said up front
- By default the sandboxed process has unrestricted network access | https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/networking.mdx | read 2026-12-25
- On Linux --open-port permits that port on any IP address | same page | read 2026-12-25
## 2. Known problems
- Open issues not reviewed; nothing is claimed from them.
## 3. Reasons for care
- Daily update check sends a random installation UUID, version, OS, arch; NONO_NO_UPDATE_CHECK=1 | crates/nono-cli/src/update_check.rs | read 2026-12-25
- Capability sandbox on the shared kernel, not a VM | SECURITY.md, docs/cli/internals/security-model.mdx | read 2026-12-25
## 4. Alternatives (and when each is better)
- NanoClaw, Moltis, Frona: agents with built-in isolation (see their reviews on this site)
## 5. What our page adds
- Open network default, Linux port behaviour, update check and WSL2 limits in one place
