# Devo (read for /power-local-llm/devo-review)

## 1. Not said up front
- The folder trust prompt covers the interactive TUI only; Desktop, headless `devo prompt` and Native/ACP clients are not gated; it is not a sandbox. | https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md | read 2026-12-25
- Python kernels are trusted user-privileged processes, not OS-isolated. | https://github.com/7df-lab/devo/blob/main/README.md | read 2026-12-25
- The detailed local-model guide is in Chinese; a custom model without a context window is treated as 200000 tokens. | https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md | read 2026-12-25

## 2. Known problems
- User report, open: project `.devo/config.toml` SessionStart hook runs a command without approval (filed 2026-07-20). | https://github.com/7df-lab/devo/issues/159 | read 2026-12-25
- Release workflow sets CSC_IDENTITY_AUTO_DISCOVERY: false and notarization is commented out in electron-builder.yml. | https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml , https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml | read 2026-12-25

## 3. Reasons for care
- Default preset runs shell commands in the workspace without approval. | https://devo.7df.ai/docs/using-devo/permissions | read 2026-12-25
- A local model does not make the app offline (model directory, web tools, updates). | local-models guide above | read 2026-12-25
- No privacy policy or imprint found (devo.7df.ai/privacy and /terms return 404). | https://devo.7df.ai | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenCode: terminal-first agent with many providers. Aider: git-based pair programming. Cline: agent inside VS Code. | PromptQuorum tiles and reviews

## 5. What our page adds
- Trust-prompt scope, Python isolation, open report and signing state together, plus alternatives.
