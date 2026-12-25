# Genkit (read for /power-local-llm/genkit-review)

## 1. Not said up front
- CLI and Developer UI send usage events to Google Analytics after the first-run notice is acknowledged, unless analyticsOptOut is set | https://github.com/genkit-ai/genkit/blob/main/genkit-tools/common/src/utils/analytics.ts | read 2026-12-25
- Python SDK removed from this repository, moved to genkit-ai/genkit-python | https://github.com/genkit-ai/genkit/commits/main | read 2026-12-25
## 2. Known problems
- User report, open: Ollama plugin drops tool_calls in streaming mode | https://github.com/genkit-ai/genkit/issues/7338 | read 2026-12-25
## 3. Reasons for care
- Quickstarts use cloud providers; local use needs the Ollama plugin and a separate Ollama server | https://genkit.dev/docs/js/integrations/ollama/ | read 2026-12-25
- Traces: nothing leaves the process until an OpenTelemetry SDK is started | https://genkit.dev/docs/js/local-observability/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- LangChain (breadth), Semantic Kernel (.NET), CrewAI (role-based agents) | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- The analytics opt-out command and the open Ollama report, in 9 languages.
