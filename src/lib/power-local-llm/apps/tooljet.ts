// Local AI App Directory — ToolJet (layer: low-code internal-tool builder with AI app generation; self-hosted, AGPL-3.0 Community Edition).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: tooljet-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: tooljet.com (pricing, privacy policy, terms), docs.tooljet.com (setup/docker, setup/tooljet-ai overview + tj-ai-enterprise, build-with-ai model-selection + mcp/overview,
// 2.50.0-lts data-sources/restapi), github.com/ToolJet/ToolJet (README, LICENSE, GitHub API, Releases, commits).
// Notes:
// - Locality 'hybrid': the platform is self-hosted (Docker, Kubernetes, cloud images). ToolJet AI (app generation, query builder, agent builder) is listed as an Enterprise feature in the README; the docs describe a
//   ToolJet-managed AI server (data leaves the network), BYOK through that server (Enterprise) and a separate self-hosted AI server image (Enterprise). Documented providers: OpenAI, Anthropic, Grok, OpenRouter, Gemini/DeepSeek
//   on the managed server. The docs do NOT list Ollama or local models. Included as a self-hosted builder with an MCP server for the user's own coding agent and a generic REST API data source; no local-LLM path is documented.
// - License: repository LICENSE = AGPL-3.0 (Community Edition); README lists ToolJet AI and other features as Enterprise.
// - Install: README "Try using Docker" = one docker run command (tooljet/try:ee-lts-latest, a quick local try); production deployment docs use Docker Compose with env helper scripts. Tier set from the easiest path.
// - HQ: US, from the Terms of Use (ToolJet Solutions, Inc, registered office San Francisco, CA; California governing law; the terms also name arbitration at Bangalore for disputes).
// Last upstream update: 2026-12-23 (newest commit on the default branch; latest releases v4.0.17-lts and v3.21.106-lts on 2026-12-23) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tooljet',
  name: 'ToolJet',
  categories: ['workflow-node-builders'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'],
  worksWith: ['OpenAI API', 'Anthropic API', 'OpenRouter', 'Grok', 'Docker', 'Kubernetes', 'PostgreSQL', 'MCP', 'Claude Code', 'Cursor'],
  engine: 'external', // ToolJet bundles no model; AI features use ToolJet's managed AI server or a provider key on Enterprise
  license: 'AGPL-3.0 (Community Edition)', // repository LICENSE; AI features and several others are Enterprise
  price: 'freemium', // Community Edition free; Cloud plans from a free tier; self-hosted Enterprise by quote (pricing page, read 2026-12-23)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/docker give no RAM or CPU figure
  stars: 41405, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'tooljet.com',
  storeLinks: { web: 'https://tooljet.com', github: 'https://github.com/ToolJet/ToolJet' },
  installEffort: 'one-command',
  installEvidence: 'README "Try using Docker" (read 2026-12-23): one docker run command with tooljet/try:ee-lts-latest for a local trial; docs.tooljet.com/docs/setup/docker lists the Compose-based production setup (compose file, .env helper script, TOOLJET_HOST). Releases page has no downloadable assets.',
  hqCountry: 'US',
  hqCountrySource: 'https://tooljet.com/terms',
  mcpSupport: true,
  compare: { visualBuilder: true, dockerDeploy: true, mcp: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/ToolJet/ToolJet/releases/tag/v4.0.17-lts',
  pqReview: { date: '2026-12-23', version: '4.0.17-lts', versionSourceUrl: 'https://github.com/ToolJet/ToolJet/releases/tag/v4.0.17-lts' },
  tagline: {
    en: 'Open-source builder for internal tools with AI app generation and an MCP server; self-hosted, but AI features use cloud model providers',
    de: 'Open-Source-Baukasten für interne Werkzeuge mit KI-App-Erzeugung und MCP-Server; selbst gehostet, KI-Funktionen nutzen aber Cloud-Modellanbieter',
    fr: 'Outil open source de création d’outils internes avec génération d’apps par IA et serveur MCP ; auto-hébergé, mais les fonctions IA passent par des fournisseurs de modèles cloud',
    ja: 'AIによるアプリ生成とMCPサーバーを備えた社内ツール向けオープンソースビルダー。セルフホスト可能だが、AI機能はクラウドのモデル提供元を利用',
    zh: '内置 AI 应用生成和 MCP 服务器的开源内部工具构建器；可自托管，但 AI 功能使用云端模型提供商',
    es: 'Constructor de código abierto para herramientas internas con generación de apps por IA y servidor MCP; autoalojado, pero las funciones de IA usan proveedores de modelos en la nube',
    pt: 'Construtor de código aberto para ferramentas internas com geração de apps por IA e servidor MCP; auto-hospedado, mas os recursos de IA usam provedores de modelos na nuvem',
    ar: 'أداة مفتوحة المصدر لبناء الأدوات الداخلية مع توليد التطبيقات بالذكاء الاصطناعي وخادم MCP؛ تُستضاف ذاتيًا لكن ميزات الذكاء الاصطناعي تستخدم مزودي نماذج سحابيين',
    ko: 'AI 앱 생성과 MCP 서버를 갖춘 사내 도구용 오픈소스 빌더. 직접 호스팅할 수 있지만 AI 기능은 클라우드 모델 제공업체를 사용합니다',
  },
  reviewSlug: 'tooljet-review',
  lastVerifiedDate: '2026-12-23',
}
