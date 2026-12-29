# CeDesk (read for /power-local-llm/cedesk-review)

Original source: https://github.com/Cevanos/CeDesk (no separate CeDesk website; repo homepage field empty). Read 2026-12-29.

## 1. Not said up front
- The README leads with "open-source help desk ... alternative to Zendesk, Freshdesk, ..." and Cevanos AI. It also says "CeDesk ships no AI of its own: every AI feature is a call to a connected Cevanos workspace" | https://github.com/Cevanos/CeDesk#readme | read 2026-12-29
- A self-hosted CeDesk "has every feature and no plan limits"; limits apply only to workspaces a Cevanos operator puts on a cloud plan | https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md | read 2026-12-29 (NUGGET, used in title)
- AI Triage alone can run on the operator's own OpenAI, Anthropic, Gemini or Bedrock key; summaries, drafts and other AI features still need Cevanos | docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md | read 2026-12-29
- Example server: 2 CPUs, 4 GB memory, plus 1.5 GB for the virus scan | docs/SELF_HOSTING.md | read 2026-12-29

## 2. Known problems
- Version 0.1.0 is the first release (published 2026-12-29); repository created 2026-11-23 | GitHub API / releases | read 2026-12-29
- Web app has one interface locale, hard-set to "en" ("one locale for now"); messages folder holds only en.json | frontend/src/i18n/request.ts, frontend/messages | read 2026-12-29
- Open issues at read time included an MCP connector request (#21) and dependency/CI updates; nothing blocking found | GitHub issues | read 2026-12-29

## 3. Reasons for care
- Operator owns backups, updates, SPF/DKIM; CEDESK_SECRET_KEY must be kept and never changed (encrypts 2FA secrets, credentials) | docs/SELF_HOSTING.md | read 2026-12-29
- With a Cevanos key set, content goes to Cevanos; its privacy policy names itself processor for chat content, model providers as sub-processors, no training of general-purpose models on workspace content | https://cevanos.ai/privacy | read 2026-12-29
- HQ: privacy policy and terms print "30 N Gould St, Ste R, Sheridan, WY 82801, United States" | https://cevanos.ai/privacy, https://cevanos.ai/terms | read 2026-12-29
- No usage-telemetry setting found in docs/SETTINGS.md (traffic not inspected) | read 2026-12-29

## 4. Alternatives (and when each is better)
- Chatwoot: self-hosted inbox with built-in live chat, much larger project | /power-local-llm/chatwoot-review
- ChatterMate: AI support platform that can run with a local OpenAI-compatible model | /power-local-llm/chattermate-review
- Tiledesk: support and chatbot platform that can connect to Ollama or vLLM | /power-local-llm/tiledesk-review

## 5. What our page adds
- A neutral side-by-side with three siblings in the directory's chat-app-bots segment; the exact split between CeDesk's own features and what needs Cevanos or a provider key; not installed or tested by PromptQuorum.
