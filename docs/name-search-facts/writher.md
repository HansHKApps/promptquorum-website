# WritHer (read for /power-local-llm/writher-review)

## 1. Not said up front
- Newest download v1.4.1 (2026-07-19) predates README items: CPU/CUDA choice in Settings, audio cues, hold-mode recording cap, AltGr menu fix | https://github.com/benmaster82/writher/compare/v1.4.1...main | read 2026-12-25
- Default speech model in the v1.4.1 source is base; current README says small | https://github.com/benmaster82/writher/blob/v1.4.1/config.py | read 2026-12-25
- Only the assistant needs an LLM server (Ollama or OpenAI-compatible, tool calls) | https://github.com/benmaster82/writher | read 2026-12-25
## 2. Known problems
- Issue 44: AltGr moved cursor / triggered menus in Notepad; fixed by PR 45 merged 2026-10-27, after v1.4.1 | https://github.com/benmaster82/writher/issues/44 | read 2026-12-25
- Speech model download from Hugging Face can stall on first start | README | read 2026-12-25
## 3. Reasons for care
- A remote assistant server URL receives assistant requests | https://getwrither.com/faq/ | read 2026-12-25
- Voice commands can delete items (spoken confirmation) | README | read 2026-12-25
- No legal notice or privacy policy on the website | https://getwrither.com | read 2026-12-25
## 4. Alternatives (and when each is better)
- Handy (mac/win/linux), OpenWhispr (also iOS, meeting notes), open-wispr (Mac) | existing PromptQuorum reviews
## 5. What our page adds
- The gap between the packaged release and the repository.
