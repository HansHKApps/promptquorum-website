# LibreFang (read for /power-local-llm/librefang-review)

Note: librefang.ai and docs.librefang.ai were NOT fetched. librefang.ai/robots.txt (read 2026-12-25) disallows ClaudeBot, anthropic-ai and Claude-Web, so the repository is the only source used.

## 1. Not said up front
- Local AI is reached through a provider driver: the README lists "28 LLM Providers" including Ollama, and its crate list names provider drivers (anthropic, openai, gemini ...) but no inference engine. The Ollama registry entry points at http://127.0.0.1:11434/v1 with no key required. | https://github.com/librefang/librefang#key-features and https://raw.githubusercontent.com/librefang/librefang/main/crates/librefang-runtime/tests/fixtures/registry/providers/ollama.toml | read 2026-12-25
- Installers exist per OS: release v2026.12.18 (published 2026-12-24) has .dmg (aarch64 and x64), Windows -setup.exe and .msi, Linux .AppImage, .deb and .rpm, plus CLI archives; the README leads with a curl install script, Homebrew, Cargo, pacman, Nix and Docker. | https://github.com/librefang/librefang/releases/tag/v2026.12.18 | read 2026-12-25
- Release also lists an unsigned Android APK and an .ipa; the README documents neither. | same release page | read 2026-12-25
- The project is "a community fork of RightNow-AI/openfang" with a "merge-first PR policy". | https://github.com/librefang/librefang#what-is-librefang | read 2026-12-25
- Repository created 2026-03-12; the release notes say "95 PRs from 4 contributors since v2026.11.11". | GitHub API and release page | read 2026-12-25

## 2. Known problems
- README: "OFP wire is plaintext-by-design": frame contents are not encrypted; for cross-network use run it behind WireGuard, Tailscale, an SSH tunnel or mTLS. | README Architecture section | read 2026-12-25
- README: the desktop app is "the rougher path on NixOS"; the .deb declares no webkit dependency, so apt may not pull the webview stack in. | README Nix and Debian notes | read 2026-12-25
- README: AUR account registration is unavailable, so Arch uses a signed pacman repository; desktop app for Arch is x86_64 only. | README | read 2026-12-25
- User report (issue #8916, 2026-12-20): "Galaxy S25 Installation Issue". Labelled as a user report; not verified. | https://github.com/librefang/librefang/issues/8916 | read 2026-12-25

## 3. Reasons for care
- Agents run on schedules, 24/7 and can use tools, channels (45 messaging adapters) and a REST/OpenAI-compatible API on port 4545 (README). Review what each agent may do. | README | read 2026-12-25
- Maker claims (16 security layers, 2,100+ tests, benchmarks vs other frameworks) are maker statements; PromptQuorum did not test them. | README | read 2026-12-25
- Privacy page in the repo (last updated March 2026): the software "does not phone home or send telemetry data to us"; the website uses Google Analytics and a self-hosted counter. No company address or country is named. | https://raw.githubusercontent.com/librefang/librefang/main/web/public/privacy/index.html | read 2026-12-25
- Licence MIT (GitHub API and README footer). | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenClaw (/power-local-llm/openclaw-review): personal agent with desktop installers; ZeroClaw (/power-local-llm/zeroclaw-review): single Rust binary with chat channels and approvals; Agent Zero (/power-local-llm/agent-zero-review): minimal autonomous agent. Existing PromptQuorum tiles and reviews; not tested against LibreFang.

## 5. What our page adds
- A source-only check of where local AI comes in, the install paths per OS and the plaintext-protocol caveat, in nine languages. No hands-on test.
