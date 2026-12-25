# Loors (read for /power-local-llm/loors-review)

## 1. Not said up front
- The site and docs say the macOS and Windows builds are not signed (SmartScreen / Smart App Control warnings; macOS needs `xattr -cr`). | https://loors.dev/docs/ | read 2026-12-25
- macOS is Apple Silicon only and "untested on real hardware"; Linux is x86_64 only. | https://loors.dev/docs/ | read 2026-12-25
- The self-hosted server has had no security audit and should not be exposed to the internet. | https://loors.dev/docs/ | read 2026-12-25
- License is FSL-1.1-MIT (source-available, competing use barred, each version becomes MIT two years after release); GitHub shows it as NOASSERTION. | https://github.com/IonAlfaro/loors/blob/main/LICENSE | read 2026-12-25
- Site and docs show version 0.2 while the latest release is v0.3.2 (published 2026-12-24). | https://loors.dev and https://github.com/IonAlfaro/loors/releases/tag/v0.3.2 | read 2026-12-25

## 2. Known problems
- Alpha status, single maintainer (site). | https://loors.dev | read 2026-12-25
- Manual 12 "Known gaps": SSRF checks do not pin the resolved IP; OAuth refresh tokens only in memory on Linux without a keyring. | https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md | read 2026-12-25
- One local model at a time; no memory or disk figures given. | README / manual 06 | read 2026-12-25

## 3. Reasons for care
- Agent Mode can edit files and run commands; four permission levels (Read-only, Ask (default), Auto, Turbo). | https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md | read 2026-12-25
- "ChatGPT (your plan)" option uses OpenAI's "Sign in with ChatGPT"; OpenAI terms not checked. | manual 06 | read 2026-12-25
- Linux needs bubblewrap, libsecret, python3, util-linux and FUSE. | README | read 2026-12-25
- No telemetry setting found ("we found nothing", not "there is none"); network traffic not inspected. No privacy policy page; short privacy note in docs; no country named.

## 4. Alternatives (and when each is better)
- OpenCode: MIT terminal coding agent (own tile). n8n: workflow automation platform (own tile). Flowise: visual builder, Apache-2.0 (own tile). Langflow: visual builder, MIT (own tile). Platforms and licenses taken from their tiles.

## 5. What our page adds
- Unsigned builds and untested scope in one place, license terms in plain words and a list of what was not verified. No hands-on test.
