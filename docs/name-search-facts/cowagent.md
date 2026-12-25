# CowAgent (read for /power-local-llm/cowagent-review)

## 1. Not said up front
- Permission modes (read-only, workspace-write, full-access) are argument-level checks, not an OS sandbox; in workspace-write without the sandbox a program started from the shell can write elsewhere | https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md | read 2026-12-25
- The optional OS sandbox (agent_security.sandbox) is off by default and not available on Windows | https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md | read 2026-12-25
- Code default is full-access for a configuration without the key; new desktop/mobile, script and compose installs write workspace-write | https://github.com/zhayujie/CowAgent/blob/master/config.py | read 2026-12-25

## 2. Known problems
- Advisory GHSA-qwjc-xv6c-mqfx: unauthorised code execution via a tool plugin, affected below 1.7.0 | https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx | read 2026-12-25

## 3. Reasons for care
- The agent has access to the local operating system; deploy only in trusted environments | https://github.com/zhayujie/CowAgent/blob/master/README.md | read 2026-12-25
- Web console without a password listens on this computer only; with a password it opens to the network | https://docs.cowagent.ai/channels/web | read 2026-12-25

## 4. Alternatives (and when each is better)
- nanobot (smaller agent), ZeroClaw (sandboxes and approvals in Rust), QwenPaw (built-in local runtime) | PromptQuorum directory entries | read 2026-12-25

## 5. What our page adds
- What the permission modes do and do not enforce, next to the install defaults and alternatives.
