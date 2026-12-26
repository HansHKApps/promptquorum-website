// Local AI App Directory — Inkeep Agents by Inkeep, Inc. (layer: self-hosted visual and TypeScript AI agent builder)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: docs.inkeep.com (overview, quick start, models, pricing), github.com/inkeep/agents (README,
// LICENSE.md, SUPPLEMENTAL_TERMS.md, docker-compose.yml, create-agents setup code), the npm registry (@inkeep/agents-cli 0.81.1,
// 2026-11-18) and inkeep.com/policies/privacy + /terms-of-service. Not installed or tested.
// Last upstream update: 2026-12-25 (commit ac5e125e in agents-api) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'inkeep-agents',
  name: 'Inkeep Agents',
  categories: ['workflow-node-builders', 'agent-frameworks', 'multi-agent-orchestration'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'hybrid', // self-hosted; model calls go to the configured provider (cloud by default, or a custom OpenAI-compatible endpoint)
  platforms: ['mac', 'win', 'linux'], // runs through Node.js + Docker
  worksWith: ['OpenAI API', 'Anthropic API', 'MCP', 'Docker', 'PostgreSQL'],
  engine: 'external', // no model bundled
  license: 'Elastic License 2.0 with Inkeep Supplemental Terms (source-available)',
  price: 'freemium', // docs pricing page: Open Source free; Enterprise on request
  hardware: null, // no minimum stated in the sources read
  stars: 1519,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'docs.inkeep.com',
  storeLinks: {
    web: 'https://docs.inkeep.com',
    github: 'https://github.com/inkeep/agents',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Quick start: Node.js 22+, Docker, pnpm 10+; npx @inkeep/create-agents, pnpm setup-dev, pnpm dev; server path is docker-compose.yml plus a generated .env; no installer asset on GitHub releases; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://inkeep.com/policies/terms-of-service',
  tagline: {
    en: 'Self-hostable agent builder with a visual editor and TypeScript SDK; source-available license bars offering an agent builder to others',
    de: 'Selbst hostbarer Agent-Builder mit visuellem Editor und TypeScript-SDK; die Source-available-Lizenz verbietet, anderen einen Agent-Builder anzubieten',
    fr: "Créateur d'agents auto-hébergeable avec éditeur visuel et SDK TypeScript ; la licence source-available interdit d'offrir un tel outil à des tiers",
    ja: '画面型エディタとTypeScript SDKを備えた自前ホスト可能なエージェント作成ツール。ソース公開型ライセンスは他者向けビルダー提供を禁止',
    zh: '带可视化编辑器和 TypeScript SDK 的可自托管智能体构建器；源码可见许可证禁止向他人提供智能体构建器',
    es: 'Creador de agentes autoalojable con editor visual y SDK de TypeScript; su licencia de código disponible prohíbe ofrecer un creador a terceros',
    pt: 'Criador de agentes auto-hospedável com editor visual e SDK TypeScript; a licença de código disponível proíbe oferecer um criador a terceiros',
    ar: 'أداة لبناء الوكلاء قابلة للاستضافة الذاتية بمحرر مرئي وSDK بلغة TypeScript، وترخيصها يمنع تقديم أداة بناء وكلاء للغير',
    ko: '시각 편집기와 TypeScript SDK를 갖춘 직접 호스팅형 에이전트 빌더. 소스 공개형 라이선스는 타인 대상 빌더 제공을 금지',
  },
  reviewSlug: 'inkeep-agents-review',
  pqReview: { date: '2026-12-25', version: '0.81.1', versionSourceUrl: 'https://www.npmjs.com/package/@inkeep/agents-cli' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated there, never false.
  // localLlm: docs "Custom OpenAI-compatible" provider with base URL (one example uses 127.0.0.1); Ollama is not documented, so ollama is unset.
  compare: { visualBuilder: true, localLlm: true, dockerDeploy: true, apiServer: true, mcp: true, multiAgent: true, toolCalling: true, webUi: true, cliTool: true },
  verdict: 'Best for developer teams that want a code-and-canvas agent builder for their own assistants; limited by a source-available license that bars offering an agent builder to others, a developer-style Docker setup, Enterprise-only access controls and no documented Ollama path. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  // 2026-12-26: lastUpstreamUpdate and lastUpstreamUpdateSource unset on purpose. https://github.com/inkeep/agents returned HTTP 404 (web and GitHub API) on 2026-12-26 although docs.inkeep.com still links it, so the 2026-12-25 commit date (ac5e125e, read 2026-12-25) can no longer be confirmed from a primary source. Set again once a primary source shows a dated release or commit.
}
