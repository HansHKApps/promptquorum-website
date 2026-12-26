// Local AI App Directory — MCPHub (layer: self-hosted MCP gateway / control panel)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: mcphub.app (+ pricing, legal/privacy, legal/terms), README, docs (smart-routing, environment variables), .env.example,
// release v1.4.1 (2026-12-21), security advisories, GitHub API. Last commit on main 2026-12-25 -> NOT stale.
// No HQ flag: privacy policy, terms and pricing name no country; maintainer's GitHub profile lists no location.
// Enterprise price $499 USD one-time as stated in the README.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mcphub',
  name: 'MCPHub',
  categories: ['mcp-servers-skills'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Docker', 'PostgreSQL', 'OpenAI', 'OpenWebUI', 'Cherry Studio', 'Cursor', 'Claude Code'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 2943,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'mcphub.app',
  storeLinks: {
    web: 'https://mcphub.app',
    github: 'https://github.com/samanhappy/mcphub',
  },
  installEffort: 'one-command',
  installEvidence: 'README: docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub (release v1.4.1 ships no binaries); checked 2026-12-25',
  tagline: {
    en: 'Self-hosted gateway and dashboard that puts many MCP servers behind one address, with access control and optional tool search',
    de: 'Selbst gehostetes Gateway mit Dashboard, das viele MCP-Server unter einer Adresse bündelt, mit Zugriffskontrolle und optionaler Tool-Suche',
    fr: 'Passerelle auto-hébergée avec tableau de bord qui réunit de nombreux serveurs MCP à une adresse, avec contrôle d’accès et recherche d’outils en option',
    ja: '多数のMCPサーバーを一つの接続先にまとめる自己ホスト型ゲートウェイ。アクセス制御と任意のツール検索を備える',
    zh: '把众多MCP服务器统一到一个地址的自托管网关和面板，带访问控制和可选的工具搜索',
    es: 'Pasarela autoalojada con panel que reúne muchos servidores MCP en una dirección, con control de acceso y búsqueda de herramientas opcional',
    pt: 'Gateway auto-hospedado com painel que reúne muitos servidores MCP em um endereço, com controle de acesso e busca de ferramentas opcional',
    ar: 'بوابة تُستضاف ذاتياً مع لوحة تحكم تجمع خوادم MCP كثيرة في عنوان واحد، مع ضبط الوصول وبحث اختياري عن الأدوات',
    ko: '여러 MCP 서버를 한 주소로 묶는 자체 호스팅 게이트웨이와 대시보드. 접근 제어와 선택형 도구 검색 제공',
  },
  reviewSlug: 'mcphub-review',
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '1.4.1',
    versionSourceUrl: 'https://github.com/samanhappy/mcphub/releases/tag/v1.4.1',
  },
  verdict: 'Best for people who run several MCP servers from more than one client and want one dashboard; limited by extra services for Smart Routing and a security history that makes prompt updates necessary.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, dockerDeploy: true, mcpGateway: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/samanhappy/mcphub/commits/main',
}
