// Directory tile: taOS (self-hosted web desktop for AI agents)
// Verified 2026-12-25, no hands-on testing. Sources: https://taos.my (home, privacy, terms), https://github.com/jaylfc/taOS
// (README, release v1.0.0-beta.63 of 2026-12-16, master commits to 2026-12-22, install-server.sh, auto_update.py).
// License AGPL-3.0. HQ GB: the terms page names a sole trader based in the United Kingdom.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'taos',
  name: 'taOS',
  categories: ['autonomous-agents', 'multi-agent-orchestration'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['linux', 'mac', 'selfhosted', 'rpi'],
  worksWith: ['Ollama', 'llama.cpp', 'MCP'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 637,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'serve'],
  url: 'taos.my',
  storeLinks: { web: 'https://taos.my', github: 'https://github.com/jaylfc/taOS' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: GitHub README install command (github.com/jaylfc/taOS), run from a terminal',
  installOn: ['linux', 'mac'],
  mcpSupport: true,
  tagline: {
    en: 'Beta web desktop for AI agents on your own box; the installer opens it to your network.',
    de: 'Beta-Web-Desktop für KI-Agenten auf eigener Hardware; der Installer öffnet ihn im Netz.',
    fr: 'Bureau web bêta pour agents d\'IA sur votre machine ; l\'installateur l\'ouvre au réseau.',
    es: 'Escritorio web beta para agentes de IA en tu equipo; el instalador lo abre a la red.',
    pt: 'Desktop web beta para agentes de IA no seu hardware; o instalador o abre à rede.',
    ja: '自分の機器で動くAIエージェント用ベータ版Webデスクトップ。導入後はネットワークに公開。',
    zh: '在自有硬件上运行 AI 智能体的测试版网页桌面；安装后向局域网开放。',
    ar: 'سطح مكتب ويب تجريبي لوكلاء الذكاء الاصطناعي على جهازك؛ المثبّت يفتحه على الشبكة.',
    ko: '내 기기에서 AI 에이전트를 돌리는 베타 웹 데스크톱. 설치하면 네트워크에 열립니다.',
  },
  reviewSlug: 'taos-review',
  pqReview: { date: '2026-12-25', version: '1.0.0-beta.63', versionSourceUrl: 'https://github.com/jaylfc/taOS/releases' },
  compare: { localLlm: true, ollama: true, memory: true, mcp: true, webUi: true, cliTool: true },
  verdict: 'A beta web desktop for running several agents on your own server. Keep it on a trusted network and decide about the install ping.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/jaylfc/taOS/commits/master',
  hqCountry: 'GB',
  hqCountrySource: 'https://taos.my/terms.html',
}
