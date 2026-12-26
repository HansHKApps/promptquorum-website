// Local AI App Directory — Usertour (layer: self-hosted user-onboarding platform with AI translation and an MCP server)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: usertour.io (home, pricing, terms, privacy, about), docs.usertour.io (self-hosting, env, MCP, business-enterprise),
// github.com/usertour/usertour (README, LICENSE, LICENSE.enterprise, release v0.9.10, AI service source). No hands-on testing.
// AI scope: MCP server for external assistants and AI translation; openai-compatible base URL possible; no local model server named in docs.
// HQ: Terms of Service name Usertour Inc. and Colorado governing law (privacy policy names no country; no imprint page).
// Last upstream update: 2026-12-25 (release v0.9.10) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'usertour',
  name: 'Usertour',
  categories: ['dev-tools-testing-docs', 'mcp-servers-skills'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hostable; AI providers default to Anthropic, an OpenAI-compatible endpoint can be set; a hosted Cloud also exists
  platforms: ['selfhosted', 'web'],
  worksWith: ['Claude Code', 'Cursor', 'Codex', 'MCP', 'Anthropic API', 'OpenAI-compatible APIs', 'Docker', 'PostgreSQL'],
  engine: 'external',
  license: 'MIT (Community Edition); enterprise directories under the Usertour Enterprise License',
  price: 'freemium', // Community Edition free; Cloud Hobby $0, Starter $59, Growth $119, Business $249 per month (pricing page, 2026-12-25)
  hardware: null, // no requirements published
  stars: 2349, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'usertour.io',
  storeLinks: {
    web: 'https://www.usertour.io',
    github: 'https://github.com/usertour/usertour',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs.usertour.io self-hosting (read 2026-12-25): Docker and Docker Compose, copy .env.example to .env, docker compose up -d with PostgreSQL and Redis; a hosted Cloud exists for users who do not want to run it locally',
  hqCountry: 'US',
  hqCountrySource: 'https://www.usertour.io/terms', // Usertour Inc., governing law State of Colorado
  tagline: {
    en: 'Open-source platform for product tours, checklists and surveys that you can self-host, with an MCP server and bring-your-own AI translation',
    de: 'Open-Source-Plattform für Produkttouren, Checklisten und Umfragen zum Selbsthosten, mit MCP-Server und KI-Übersetzung über den eigenen Anbieter',
    fr: 'Plateforme open source de visites guidées, listes de tâches et sondages à héberger soi-même, avec serveur MCP et traduction IA via votre fournisseur',
    es: 'Plataforma de código abierto para recorridos de producto, listas de tareas y encuestas autoalojable, con servidor MCP y traducción con tu proveedor de IA',
    pt: 'Plataforma open source de tours de produto, checklists e pesquisas que você mesmo hospeda, com servidor MCP e tradução com o seu provedor de IA',
    ja: 'プロダクトツアー・チェックリスト・アンケートを自社ホストできるオープンソース基盤。MCPサーバーと自前のAI翻訳に対応',
    zh: '可自托管的开源产品引导、清单与问卷平台，提供 MCP 服务器和自带服务商的 AI 翻译',
    ar: 'منصة مفتوحة المصدر لجولات المنتج وقوائم المهام والاستبيانات يمكن استضافتها ذاتيًا، مع خادم MCP وترجمة بالذكاء الاصطناعي عبر مزوّدك',
    ko: '직접 호스팅할 수 있는 오픈소스 제품 투어·체크리스트·설문 플랫폼. MCP 서버와 자체 AI 번역 제공자를 지원합니다',
  },
  reviewSlug: 'usertour-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.10',
    versionSourceUrl: 'https://github.com/usertour/usertour/releases/tag/v0.9.10',
  },
  // No compare block: compare-schema.ts has no segment for dev-tools-testing-docs or mcp-servers-skills.
  verdict: 'Best for product teams that want in-app tours on their own servers and can run Docker; limited by a paid licence for branding removal and SSO, a production setup that needs separate PostgreSQL and Redis, and AI features whose docs name no local model server.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, dockerDeploy: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // release v0.9.10
  lastUpstreamUpdateSource: 'https://github.com/usertour/usertour/releases/tag/v0.9.10',
}
