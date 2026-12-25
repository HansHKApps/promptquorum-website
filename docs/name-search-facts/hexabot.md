# Hexabot (read for /power-local-llm/hexabot-review)

## 1. Not said up front
- The free Community plan is 1 user and 10 workflows, no license key; paid from $19/month. | https://hexabot.ai/pricing | read 2026-12-25
- No Ollama provider is named in the v3 provider list; self-hosted models go through the OpenAI-compatible provider. | https://docs.hexabot.ai/faq/which-ai-llm-providers-does-hexabot-support | read 2026-12-25
- The model binding defaults to provider `openai`. | https://github.com/hexabot-ai/Hexabot/blob/main/packages/api/src/extensions/actions/ai/model.binding.ts | read 2026-12-25

## 2. Known problems
- GitHub Releases page lists v2.2.2 (2025-01-24) as latest; the current 3.7.0 is on npm (2026-11-18). | https://github.com/hexabot-ai/Hexabot/releases , https://www.npmjs.com/package/@hexabot-ai/cli | read 2026-12-25
- Requires Node.js ^24.22.1. | https://docs.hexabot.ai/quickstart/installation | read 2026-12-25

## 3. Reasons for care
- FCL-1.0-ALv2: no competing use, no bypass of the license key, Apache 2.0 after two years. | https://github.com/hexabot-ai/Hexabot/blob/main/LICENSE.md | read 2026-12-25
- Paid license keys are validated against the Lemon Squeezy API. | https://github.com/hexabot-ai/Hexabot/blob/main/packages/api/src/license/services/lemon-squeezy.service.ts | read 2026-12-25
- The privacy policy covers the website and extension library; we found no statement about what a self-hosted install sends. | https://hexabot.ai/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- n8n, Activepieces: general automation beyond conversations. Dify: AI app building with RAG. Sim: agent workflow builder. | PromptQuorum directory records | read 2026-12-25

## 5. What our page adds
- Plan limits, licence terms and the local-model route in one place.
