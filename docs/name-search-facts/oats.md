# OATS (read for /power-local-llm/oats-review)

## 1. Not said up front
- The default backend is Ariso cloud with sign-in; audio streams there | https://github.com/ariso-ai/oats#readme | read 2027-01-01
- Local mode needs a one-time model download in Settings; multi-language is marked "No" for it | same README | read 2027-01-01
## 2. Known problems
- Windows is a release preview; local Windows transcription is described as internal QA | same README | read 2027-01-01
## 3. Reasons for care
- Product page says nothing goes to a third-party cloud; Ariso itself is the cloud in the default mode | https://ariso.ai/oats | read 2027-01-01
- Optional OpenAI, Gemini, Anthropic or custom endpoint for notes | https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts | read 2027-01-01
- Error diagnostics are opt-in, off by default, inert in local mode | https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts | read 2027-01-01
## 4. Alternatives (and when each is better)
- Meetily (local, Linux too), Minutes (Markdown and MCP), Anarlog (notepad), Humla (Mac, local) | PromptQuorum directory records
## 5. What our page adds
- Which mode is the default and what leaves the machine in each.
