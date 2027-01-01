// Local AI App Directory — My Virtual Office (self-hosted visual office for AI agents).
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against myvirtualoffice.ai, github.com/eliautobot/my-virtual-office (README, LICENSE, app/license.py,
// app/index.html, docs/UPDATING.md, docs/RELEASE-NOTES-0.23.0.md, docs/AGENT-PC-ARCHITECTURE.md, docker-compose.yml, tags).
// Not found: privacy policy, terms or imprint (those paths on myvirtualoffice.ai return the homepage), company country.
// Last upstream update: 2026-12-29 (release v0.24.0, read 2027-01-01) -> no stale warning.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'my-virtual-office',
  name: 'My Virtual Office',
  categories: ['multi-agent-orchestration'],
  interfaces: ['web'],
  locality: 'hybrid', // the office server is self-hosted; the models belong to the connected agent tools and may be cloud or local
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'rpi'], // docs: Linux/macOS/Windows server, Docker Desktop; README: amd64 + arm64 images, Raspberry Pi 5
  worksWith: ['OpenClaw', 'Hermes', 'Claude Code', 'Codex', 'OpenCode', 'Paperclip', 'Letta', 'Agent Zero', 'nanobot'],
  engine: 'external', // runs no model itself; it connects to agent tools
  license: 'AGPL-3.0', // LICENSE file + GitHub API; README: AGPL-3.0-or-later, commercial licensing separate
  price: 'freemium', // free demo (up to 3 agents); site lists a USD 19.99 one-time Early Bird licence (site read 2027-01-01)
  hardware: null,
  stars: 513, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'myvirtualoffice.ai',
  storeLinks: {
    web: 'https://myvirtualoffice.ai/',
    github: 'https://github.com/eliautobot/my-virtual-office',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: git clone + docker compose up -d, then a setup wizard at localhost:8090/setup (or plain Python 3 + Node.js 22.19+); release v0.23.0 has no downloadable assets; checked 2026-12-25',
  // No hqCountry: no privacy policy or imprint was found and the maker states no location.
  tagline: {
    en: 'Self-hosted office in the browser that shows your AI agents at work, with chat and approvals; free demo up to 3 agents',
    de: 'Selbst gehostetes Büro im Browser, das KI-Agenten bei der Arbeit zeigt, mit Chat und Freigaben; kostenlose Demo bis 3 Agenten',
    fr: 'Bureau auto-hébergé dans le navigateur qui montre vos agents IA au travail, avec discussion et validations ; démo gratuite jusqu’à 3 agents',
    es: 'Oficina autoalojada en el navegador que muestra a tus agentes de IA trabajando, con chat y aprobaciones; demo gratis hasta 3 agentes',
    pt: 'Escritório auto-hospedado no navegador que mostra seus agentes de IA trabalhando, com chat e aprovações; demo grátis com até 3 agentes',
    ja: 'AIエージェントの作業をブラウザ上のオフィスで表示するセルフホスト型ツール。チャットと承認に対応、無料デモは3体まで',
    zh: '自托管的浏览器“办公室”，展示 AI 智能体的工作状态，支持聊天与审批；免费演示最多 3 个智能体',
    ar: 'مكتب مستضاف ذاتيًا في المتصفح يعرض وكلاء الذكاء الاصطناعي أثناء العمل مع الدردشة والموافقات؛ نسخة تجريبية مجانية حتى 3 وكلاء',
    ko: 'AI 에이전트가 일하는 모습을 브라우저 속 사무실로 보여 주는 셀프 호스팅 도구. 채팅과 승인 지원, 무료 데모는 에이전트 3개까지',
  },
  reviewSlug: 'my-virtual-office-review',
  pqReview: {
    date: '2027-01-01',
    version: '0.24.0',
    versionSourceUrl: 'https://github.com/eliautobot/my-virtual-office/releases',
  },
  // No compare block: multi-agent-orchestration has no comparison segment in compare-schema.ts.
  verdict: 'Best for people who already run agent tools such as OpenClaw, Hermes or Codex and want to watch and answer them from one self-hosted page; the free demo stops at 3 agents, it has no passcode until you set one, no privacy policy or terms page was found, and PromptQuorum has not tested it.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, approvals: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-29', // GitHub release v0.24.0
  lastUpstreamUpdateSource: 'https://github.com/eliautobot/my-virtual-office/releases',
}
