# Panelize (read for /power-local-llm/panelize-review)

## 1. Not said up front
- The 14 built-in panels load cloud chatbot websites with the user's own login; local models (Ollama with zero CORS setup, LM Studio, vLLM) are added as custom OpenAI-compatible API panels | https://github.com/Manho/Panelize#readme | read 2026-12-25
- No API keys needed for built-in panels or custom chat sites; keys only for cloud API endpoints the user adds; stored device-local (IndexedDB) | README | read 2026-12-25
## 2. Known problems
- Strips frame-blocking headers via declarativeNetRequest so provider sites load in panels (scoped to its own pages on Chrome 145+); omits the extension Origin header for local APIs | README FAQ | read 2026-12-25
- Firefox build not maintained; Chrome and Edge officially supported | README | read 2026-12-25
## 3. Reasons for care
- Independent project, not affiliated with any provider; README asks users to review each provider's terms and does not guarantee how providers interpret them | README FAQ
- Cookies used locally in two narrow cases (README); host permissions requested on demand
- Prompts go to whatever a panel points to (provider website or user's own server)
## 4. Alternatives (and when each is better)
- Page Assist (sidebar for one local model), PageGrok (page summaries), WebBrain (browser agent) | our own reviews
## 5. What our page adds
- Which panels are cloud vs local, header-stripping and terms notes, no-server claim attributed; stated as not tested.
