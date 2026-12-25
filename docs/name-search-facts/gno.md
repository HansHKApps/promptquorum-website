# GNO (read for /power-local-llm/gno-review)

## 1. Not said up front
- The install needs the Bun runtime, version 1.4.1 or newer (`bun install -g @gmickel/gno`) | https://github.com/gmickel/gno | read 2026-12-25
- On macOS, vector search needs Homebrew SQLite | https://github.com/gmickel/gno | read 2026-12-25
- Windows: only x64 is validated; the desktop app is a portable beta zip; docs list no MSI installer and no automatic update; code signing is not stated | https://gno.sh/docs/windows | read 2026-12-25
- Models auto-download to ~/.cache/gno/models on first use; `GNO_NO_AUTO_DOWNLOAD=1` stops this | https://github.com/gmickel/gno | read 2026-12-25
- Optional hosted publishing plans: Free (10 notes, 3 collections), Pro $9/month, Team $29/month; the page lists encrypted shares under both Team and lower plans | https://gno.sh/publish | read 2026-12-25
## 2. Known problems
- Not checked: open issues were not read. We found nothing on search quality; PromptQuorum did not run the app.
- Release 2.23.0 notes: local-model embedding timed out on slow machines (fixed); damaged model files are now detected by hash | https://github.com/gmickel/gno/releases/tag/v2.23.0 | read 2026-12-25
## 3. Reasons for care
- README: "Zero telemetry"; four network boundaries named (model download, configured HTTP inference endpoint, embeddings from a named machine, uploaded export) | https://github.com/gmickel/gno | read 2026-12-25
- Privacy policy describes only the hosted service (account, billing, published content, request logs, page-open counts); it does not itemize the local app | https://gno.sh/privacy | read 2026-12-25
- Operator: Gordon Mickel, Switzerland; no postal address on imprint or privacy page | https://gno.sh/imprint | read 2026-12-25
- License MIT (GitHub LICENSE present); models carry their own licenses (Qwen family named in README).
## 4. Alternatives (and when each is better)
- QMD: command-line search over Markdown with MCP server; AnythingLLM: desktop/web document chat with built-in vector store (double-click install); Khoj: personal assistant syncing with Obsidian/Notion.
## 5. What our page adds
- A plain-language check of Bun, Windows beta zip and what stays local vs hosted; neutral alternatives table.
