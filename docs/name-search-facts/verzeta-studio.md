# Verzeta Studio (read for /power-local-llm/verzeta-studio-review)

## 1. Not said up front
- Local AI edition is a separate download; Standard edition has no built-in engine | https://verzeta.com/llms-full.txt (quick start, "Which download did I get?") | read 2026-12-26
- Built-in llama.cpp engine: no tool calling, no heartbeats, reply cap 1,024 tokens on Auto | https://verzeta.com/llms-full.txt (Local models) | read 2026-12-26
- Models are not bundled; recommended routing model about 2.3 GB, embedding model about 139 MB | https://verzeta.com/llms-full.txt | read 2026-12-26
- No price page; site and FAQ call it free and open source; commercial license offered | https://verzeta.com/faq/ , https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md | read 2026-12-26
## 2. Known problems
- Prebuilt downloads only Linux and Windows; macOS builds from source | https://verzeta.com/llms.txt | read 2026-12-26
- Android client not on Google Play yet (APK from GitHub) | https://verzeta.com/download/ | read 2026-12-26
- Windows: no native sandbox for canvas scripts, only a pattern scanner | https://verzeta.com/llms-full.txt (canvas section) | read 2026-12-26
- Only two releases (v1.0.0 2026-09-25, v1.0.1 2026-09-28); no later commit found; GitHub API listed no issues | https://api.github.com/repos/Verzeta/Verzeta-Studio | read 2026-12-26
## 3. Reasons for care
- API keys obfuscated, not encrypted | https://verzeta.com/privacy/ | read 2026-12-26
- Remote Access traffic unencrypted until TLS is turned on (self-signed certificate) | https://verzeta.com/llms-full.txt (remote access) | read 2026-12-26
- Cloud provider choice sends messages to that provider; web search defaults to DuckDuckGo; ClawHub and Hugging Face contacted only when used | https://verzeta.com/privacy/ | read 2026-12-26
- Agents run allow-listed shell commands with the user's permissions | https://verzeta.com/llms-full.txt (execution and permissions) | read 2026-12-26
- Operator: FAQ names an individual developer; no company, imprint or country found | https://verzeta.com/faq/ | read 2026-12-26
## 4. Alternatives (and when each is better)
- Jan (one local-first desktop chat), AnythingLLM (document chat), Msty (closed-source desktop client), 5ire (MCP tools) - existing PromptQuorum reviews, details from their tiles
## 5. What our page adds
- Edition-by-feature view: what the local engine cannot do, platforms, data flow, license in one place; no testing claimed
