# Draggy (read for /power-local-llm/draggy-review)

## 1. Not said up front
- Installers are not signed with a developer certificate: Windows SmartScreen warns, the macOS app is ad hoc signed and not notarized; Windows signing via SignPath is planned | https://docs.draggy.org/installation | read 2026-12-25
- The command sandbox needs WSL on Windows (administrator rights, maybe a restart, ~470 MB image) or /dev/kvm on Linux and Apple-silicon Macs; Intel Macs run commands directly and ask each time; YOLO mode has no sandbox | https://docs.draggy.org/permissions | read 2026-12-25
- macOS build is Apple silicon only (macOS 14+); first model comes from Hugging Face, about 1 to 57 GB | https://draggy.org and installation docs | read 2026-12-25

## 2. Known problems
- Update checks (start-up and every six hours) have no off switch; the install page offers only "Start without updating" | https://docs.draggy.org/privacy and https://draggy.org/privacy-policy | read 2026-12-25
- Single independent developer, no company or funding (site); GitHub page showed few stars | https://draggy.org, repo page | read 2026-12-25

## 3. Reasons for care
- A cloud provider you add receives conversations and files the model reads; sign-in with a ChatGPT or Claude plan goes through OpenAI Codex or Anthropic Claude Code (check the provider terms) | https://docs.draggy.org/providers | read 2026-12-25
- Local MCP servers run with the user's rights; YOLO mode reaches the whole computer | https://docs.draggy.org/security | read 2026-12-25
- Licence Apache-2.0 for the code, not the name or logo | repo LICENSE | read 2026-12-25
- Privacy policy names no country and there is no impressum: HQ country not set.

## 4. Alternatives (and when each is better)
- Jan or LM Studio for plain local chat; Cline or OpenCode for dedicated coding agents | existing PromptQuorum reviews

## 5. What our page adds
- Unsigned installers, sandbox prerequisites and network requests in one place, with attributed sources.
