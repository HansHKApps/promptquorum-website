# Inferpal (read for /power-local-llm/inferpal-review)

## 1. Not said up front
- Inferpal is the agent only: a model server (Ollama, LM Studio, llama.cpp, vLLM or an OpenAI-compatible server) must be installed and a model pulled before the first run | https://inferpal.estaxnet.fr/ | read 2026-12-25
- The maker's own bench measured graphics memory from 8 GB to 24 GB; below 8 GB nothing was measured, above 24 GB nothing is recommended | https://inferpal.estaxnet.fr/ | read 2026-12-25
- Ghost-text completion and the debugger step exist only in Visual Studio and VS Code; Zed, JetBrains, Qt Creator, Neovim and Emacs get the agent through an Agent Client Protocol package | https://inferpal.estaxnet.fr/ | read 2026-12-25
## 2. Known problems
- The site itself says frontier cloud models still go further and a cloud assistant is the better choice when code may go to someone else's server | https://inferpal.estaxnet.fr/ | read 2026-12-25
- Task counts (for example 14 of 14 on an 8 GB card, 12 of 12 with the debugger) are the maker's own measurements | https://inferpal.estaxnet.fr/ | read 2026-12-25
- No open user issue; the only open item is a dependency-bot pull request | https://github.com/EstaxNet/Inferpal | read 2026-12-25
## 3. Reasons for care
- Runs commands and edits files; every write, command and web call waits for approval, a cloned repository cannot approve for the user (maker description, not tested) | https://inferpal.estaxnet.fr/ | read 2026-12-25
- What can still leave: MCP servers the user adds, a documentation site indexed, web search or page fetches the agent asks about, and the name of a package it adds, checked on nuget.org, npm or PyPI (one setting turns this off) | https://github.com/EstaxNet/Inferpal#readme | read 2026-12-25
- An OpenAI-compatible endpoint can be hosted and can take an API key; then that provider sees the prompts | https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md | read 2026-12-25
- No operator address or country: no privacy page or imprint (404); "an independent open-source project by EstaxNet" | https://inferpal.estaxnet.fr/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Cline (Apache 2.0, VS Code agent), Kilo Code (MIT, VS Code, JetBrains and command line) and Tabby (Apache 2.0, self-hosted completion server) | /power-local-llm reviews | read 2026-12-25
## 5. What our page adds
- What stays on the machine, what can still go out, the hardware the maker measured, and what to check before letting an agent edit code, in one place.
