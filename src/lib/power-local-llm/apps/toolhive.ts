// Local AI App Directory — ToolHive by Stacklok (layer: MCP server runner with container isolation)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: stacklok.com/download, stacklok/toolhive + toolhive-studio (releases, advisories), docs.stacklok.com/toolhive
// (install, network isolation, client compatibility), privacy policy (iubenda 29074746), platform terms.
// UI v0.44.1 (2026-12-16), CLI v0.82.0 (2026-12-23), last substantive commit 2026-12-24 -> NOT stale.
// HQ US: privacy policy gives Stacklok, Inc, Bellevue, Washington.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'toolhive',
  name: 'ToolHive',
  categories: ['mcp-servers-skills'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Docker', 'Podman', 'LM Studio', 'Claude Code', 'Cursor'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 2410,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'stacklok.com/download',
  storeLinks: {
    web: 'https://stacklok.com/download/',
    github: 'https://github.com/stacklok/toolhive',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Desktop installers (dmg, ToolHive.Setup.exe, deb, rpm, flatpak) in toolhive-studio release v0.44.1; a container runtime is also required; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.iubenda.com/privacy-policy/29074746',
  tagline: {
    en: 'Runs MCP servers in isolated containers and connects them to AI clients, from a desktop app or command line',
    de: 'Führt MCP-Server in isolierten Containern aus und bindet sie an KI-Clients an, per Desktop-App oder Kommandozeile',
    fr: 'Exécute les serveurs MCP dans des conteneurs isolés et les relie aux clients IA, via application ou ligne de commande',
    ja: 'MCPサーバーを隔離コンテナで実行し、デスクトップアプリやコマンドラインからAIクライアントにつなぐ',
    zh: '在隔离容器中运行MCP服务器，并通过桌面应用或命令行连接AI客户端',
    es: 'Ejecuta servidores MCP en contenedores aislados y los conecta a clientes de IA, desde app de escritorio o terminal',
    pt: 'Executa servidores MCP em contêineres isolados e os conecta a clientes de IA, por app de desktop ou terminal',
    ar: 'يشغّل خوادم MCP في حاويات معزولة ويربطها بعملاء الذكاء الاصطناعي، من تطبيق مكتبي أو سطر الأوامر',
    ko: 'MCP 서버를 격리 컨테이너에서 실행하고 데스크톱 앱이나 명령줄로 AI 클라이언트에 연결',
  },
  reviewSlug: 'toolhive-review',
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '0.44.1',
    versionSourceUrl: 'https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1',
  },
  verdict: 'Best for people who want third-party MCP servers contained and managed in one app; requires Docker, Podman or a similar runtime, and desktop telemetry is on until you turn it off.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, dockerDeploy: true, mcpGateway: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/stacklok/toolhive/commits/main',
}
