# Suparagent (read for /power-local-llm/suparagent-review)

## 1. Not said up front
- Local models (Ollama, LM Studio, vLLM) run through the OpenAI-compatible engine, which the capability table lists as "Chat only, no tool execution" and teams "Unavailable"; "lead agents need to use Claude or Codex" | https://github.com/Anil-matcha/suparagent/blob/main/docs/CAPABILITIES.md and README "Known limitations" | read 2026-12-25
- The website lists "Local models" as one provider option next to Claude Code, Codex etc. and does not mention Ollama or the chat-only limit | https://suparagent.ai | read 2026-12-25
- No model is included; you bring an engine and pay your provider | README | read 2026-12-25
- Needs Node.js 22+ and uv for a source run; installers (Windows .exe, Apple silicon .dmg) exist in releases | README, release v0.8.17 | read 2026-12-25
## 2. Known problems
- README: installers experimental and unsigned; update path between releases not verified end to end; self-hosted server experimental; phone app tried on Android only; Docker computers, browser tools, native macOS preview experimental | README "Known limitations", docs/SETUP.md | read 2026-12-25
- GitHub marks v0.8.17 (2026-12-24) as pre-release | https://api.github.com/repos/Anil-matcha/suparagent/releases | read 2026-12-25
- docs/SETUP.md: published Mac download remains unsigned, "macOS Gatekeeper may reject it" | docs/SETUP.md | read 2026-12-25
## 3. Reasons for care
- The engine that answers receives the prompt and turn context; a hosted engine handles it under its provider's terms | README "Engines, data, and costs" | read 2026-12-25
- Agents can read/create/change files in assigned folders; approval modes (Ask first, Accept edits, Approve for me, Plan only) | README | read 2026-12-25
- Hosted service is separate; privacy policy says providers may process in US, India or other countries; operator Vadoo Internet Services Private Limited | https://suparagent.ai/privacy , https://suparagent.ai/terms | read 2026-12-25
- Licence Apache-2.0 (LICENSE file in repo, README) | read 2026-12-25
## 4. Alternatives (and when each is better)
- Eigent (/power-local-llm/eigent-review): desktop workspace for agent or team on files, browser, terminal; AionUi: desktop agent app for local or cloud models; Paperclip: control plane with goals and budgets for agents you already run | our own reviews | 2026-12-25
## 5. What our page adds
- Plain statement of what a local Ollama/LM Studio model can and cannot do in Suparagent, the unsigned pre-release installers, HQ/legal basis of the hosted service, and three same-segment alternatives.
- Hosted plan prices (README, USD): Free preview (own Boat compute), Starter $15, Standard $49, Pro $99 a month; paid checkout enabled per README.
- Web interface languages (docs/LOCALIZATION.md): English, German, Spanish, French, Italian, Japanese, Korean, Dutch, Polish, Brazilian Portuguese, Russian, Turkish, Simplified Chinese (13).
- Installer sizes from release assets: arm64.dmg 341,458,576 bytes; Setup.exe 302,232,926 bytes.
